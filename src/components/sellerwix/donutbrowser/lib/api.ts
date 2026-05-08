import i18n from "../i18n";

const API_PORT = 10108;
const API_BASE = `http://127.0.0.1:${API_PORT}/v1`;
const WS_URL = `ws://127.0.0.1:${API_PORT}/ws/events`;

let apiToken: string | null = null;

export function setApiToken(token: string) {
  console.log("[api] Setting API token:", token.substring(0, 5) + "...");
  apiToken = token;
}

/**
 * Maps Tauri command names to REST API endpoints
 */
const commandMap: Record<string, { method: string; path: string }> = {
  "list_browser_profiles": { method: "GET", path: "/profiles" },
  "get_groups_with_profile_counts": { method: "GET", path: "/groups" },
  "check_browser_status": { method: "POST", path: "/profiles/status" },
  "launch_browser_profile": { method: "POST", path: "/profiles/:id/run" },
  "kill_browser_profile": { method: "POST", path: "/profiles/:id/kill" },
  "create_browser_profile_new": { method: "POST", path: "/profiles" },
  "update_profile": { method: "PUT", path: "/profiles/:id" },
  "delete_profile": { method: "DELETE", path: "/profiles/:id" },
  "get_app_settings": { method: "GET", path: "/settings" },
  "save_app_settings": { method: "POST", path: "/settings" },
  "get_stored_proxies": { method: "GET", path: "/proxies" },
  "get_commercial_trial_status": { method: "GET", path: "/trial/status" },
  "has_acknowledged_trial_expiration": { method: "GET", path: "/trial/acknowledged" },
  "get_version_update_status": { method: "GET", path: "/updates/status" },
  "list_proxies": { method: "GET", path: "/proxies" },
  "create_proxy": { method: "POST", path: "/proxies" },
  "update_proxy": { method: "PUT", path: "/proxies/:id" },
  "delete_proxy": { method: "DELETE", path: "/proxies/:id" },
  "list_extension_groups": { method: "GET", path: "/extension-groups" },
  "get_supported_browsers": { method: "GET", path: "/browsers/supported" },
  "is_geoip_database_available": { method: "GET", path: "/geoip/status" },
  "download_geoip_database": { method: "POST", path: "/geoip/download" },
  "get_browser_release_types": { method: "GET", path: "/browsers/release-types" },
  "fetch_browser_versions_cached_first": { method: "GET", path: "/browsers/:browser/versions/detailed" },
  "fetch_browser_versions_with_count_cached_first": { method: "GET", path: "/browsers/:browser/versions/detailed" },
  "get_downloaded_browser_versions": { method: "GET", path: "/browsers/:browser/downloaded-versions" },
  "is_browser_supported_on_platform": { method: "GET", path: "/browsers/:browser/is-supported" },
  "download_browser": { method: "POST", path: "/browsers/download" },
  "cancel_download": { method: "POST", path: "/browsers/cancel" },
  "accept_wayfern_terms": { method: "POST", path: "/terms/accept" },
  "is_wayfern_terms_accepted": { method: "GET", path: "/terms/check" },
  "check_wayfern_terms_accepted": { method: "GET", path: "/terms/check" },
  "check_wayfern_downloaded": { method: "GET", path: "/terms/downloaded" },
  "should_show_launch_on_login_prompt": { method: "GET", path: "/settings/launch-on-login-prompt" },
  "get_table_sorting_settings": { method: "GET", path: "/settings/table-sorting" },
  "save_table_sorting_settings": { method: "POST", path: "/settings/table-sorting" },
  "get_system_language": { method: "GET", path: "/system/language" },
  "get_system_info": { method: "GET", path: "/system/info" },
};

export async function invoke<T>(command: string, args: any = {}): Promise<T> {
  // If we are in a Tauri environment, we could potentially still use tauriInvoke
  // but for standalone connection to donut-be, we use fetch.
  
  const mapping = commandMap[command];
  if (!mapping) {
    console.warn(`No API mapping for command: ${command}`);
    // Fallback to a generic endpoint if needed or throw error
    throw new Error(`Command ${command} not implemented in standalone mode`);
  }

  let path = mapping.path;
  // Handle path parameters like :id or :browser
  // Handle path parameters like :id, :browser, :version
  const pathParams: Record<string, string> = {
    ":id": args.id || args.profileId || (args.profile && typeof args.profile === 'object' ? args.profile.id : undefined),
    ":browser": args.browserStr || args.browser || (args.profile && typeof args.profile === 'object' ? args.profile.browser : undefined),
    ":version": args.version || args.browserVersion || (args.profile && typeof args.profile === 'object' ? args.profile.version : undefined)
  };

  Object.entries(pathParams).forEach(([param, value]) => {
    if (value) {
      path = path.replace(param, value);
    }
  });

  const url = `${API_BASE}${path}${mapping.method === "GET" && Object.keys(args).length > 0 && !path.includes(":") ? "?" + new URLSearchParams(args).toString() : ""}`;
  console.log(`[api] Invoking ${command} on ${url} (Token: ${!!apiToken})`);
  const options: RequestInit = {
    method: mapping.method,
    headers: {
      "Content-Type": "application/json",
      ...(apiToken ? { "Authorization": `Bearer ${apiToken}` } : {}),
    },
  };

  if (mapping.method !== "GET" && mapping.method !== "HEAD") {
    options.body = JSON.stringify(args);
  }

  const response = await fetch(url, options);
  if (!response.ok) {
    const errorText = await response.text();
    console.error(`API Error on ${url}:`, { status: response.status, error: errorText });
    throw new Error(`API Error (${response.status}): ${errorText}`);
  }

  const data = await response.json();
  
  // Automatically capture API token when settings are loaded
  if (command === "get_app_settings") {
    console.log("[api] Settings loaded. Token in response:", !!(data as any).api_token);
    if ((data as any).api_token) {
      setApiToken((data as any).api_token);
    }
  }

  return data as T;
}

/**
 * WebSocket event system to replace Tauri's listen
 */
type EventCallback<T> = (event: { payload: T }) => void;
const eventListeners: Record<string, EventCallback<any>[]> = {};
let socket: WebSocket | null = null;

function connectWebSocket() {
  if (socket || typeof window === "undefined") return;

  socket = new WebSocket(WS_URL);

  socket.onmessage = (msg) => {
    try {
      const data = JSON.parse(msg.data);
      if (data.type === "event" && data.event) {
        const callbacks = eventListeners[data.event];
        if (callbacks) {
          callbacks.forEach(cb => cb({ payload: data.payload }));
        }
      }
    } catch (e) {
      console.error("Failed to parse WS message", e);
    }
  };

  socket.onclose = () => {
    socket = null;
    // Reconnect after delay
    setTimeout(connectWebSocket, 3000);
  };

  socket.onerror = (err) => {
    console.error("WebSocket error", err);
  };
}

export async function listen<T>(event: string, handler: EventCallback<T>): Promise<() => void> {
  if (!eventListeners[event]) {
    eventListeners[event] = [];
  }
  eventListeners[event].push(handler);
  
  connectWebSocket();

  return () => {
    eventListeners[event] = eventListeners[event].filter(h => h !== handler);
  };
}

export async function emit(event: string, payload?: any): Promise<void> {
  if (!socket || socket.readyState !== WebSocket.OPEN) {
    console.warn("WebSocket not connected, cannot emit event:", event);
    return;
  }

  socket.send(JSON.stringify({
    type: "event",
    event,
    payload
  }));
}

export function getCurrentWindow() {
  return {
    minimize: async () => console.log("Window minimize requested (standalone mode)"),
    maximize: async () => console.log("Window maximize requested (standalone mode)"),
    close: async () => console.log("Window close requested (standalone mode)"),
    startDragging: async () => console.log("Window drag started (standalone mode)"),
    isMaximized: async () => false,
  };
}
