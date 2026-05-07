'use client';

import { FC, ReactNode } from 'react';
import { Plus_Jakarta_Sans } from 'next/font/google';
import clsx from 'clsx';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { VariableProvider } from '@/components/sellerwix/postiz/ui/helpers/variable.context';
import { ToasterProvider } from '@/components/sellerwix/postiz/ui/toaster/toaster';
import { ModalManager } from '@/components/sellerwix/postiz/layout/new-modal';
import { SentryComponent } from '@/components/sellerwix/postiz/layout/sentry.component';
import { HtmlComponent } from '@/components/sellerwix/postiz/layout/html.component';
import { CopilotKit } from '@copilotkit/react-core';
import { useVariables } from '@/components/sellerwix/postiz/ui/helpers/variable.context';

const jakartaSans = Plus_Jakarta_Sans({
  weight: ['600', '500'],
  style: ['normal', 'italic'],
  subsets: ['latin'],
});

const CopilotWrapper: FC<{ children: ReactNode }> = ({ children }) => {
  const { backendUrl } = useVariables();
  return (
    <CopilotKit
      credentials="include"
      runtimeUrl={(backendUrl || '') + '/copilot/chat'}
      showDevConsole={false}
    >
      {children}
    </CopilotKit>
  );
};

export const PostizClientLayout: FC<{ children: ReactNode }> = ({ children }) => {
  const pathname = usePathname();
  
  const navItems = [
    { name: "Launches", path: "/dashboard/admin/Postiz/launches" },
    { name: "Analytics", path: "/dashboard/admin/Postiz/analytics" },
    { name: "Agents", path: "/dashboard/admin/Postiz/agents" },
    { name: "Settings", path: "/dashboard/admin/Postiz/settings" },
  ];

  return (
    <VariableProvider>
      <ToasterProvider>
          <ModalManager>
            <SentryComponent>
              <HtmlComponent />
              <div
                className={clsx(
                  jakartaSans.className,
                  'dark text-foreground bg-[#020617] flex-1 flex flex-col min-h-0 overflow-hidden -m-4 md:-m-6 h-[calc(100vh-84px)] w-[calc(100%+32px)] md:w-[calc(100%+48px)]'
                )}
              >
                {/* Local Postiz Navigation Bar */}
                <div className="flex items-center gap-8 px-8 h-[60px] border-b border-white/5 bg-[#020617] shrink-0 sticky top-0 z-10">
                  {navItems.map((item) => {
                    const isActive = pathname?.startsWith(item.path);
                    return (
                      <Link 
                        key={item.path} 
                        href={item.path}
                        className={clsx(
                          "text-[14px] font-semibold tracking-wide transition-all duration-200 h-full flex items-center border-b-2 relative top-[1px]",
                          isActive 
                            ? "text-white border-[#612BD3]" 
                            : "text-white/40 border-transparent hover:text-white/80"
                        )}
                      >
                        {item.name}
                      </Link>
                    )
                  })}
                </div>
                
                {/* Main Content */}
                <div className="flex-1 overflow-y-auto relative">
                  {children}
                </div>
              </div>
            </SentryComponent>
          </ModalManager>
      </ToasterProvider>
    </VariableProvider>
  );
};
