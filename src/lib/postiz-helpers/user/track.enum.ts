/**
 * Track enum for user analytics and tracking
 */
export enum TrackEnum {
  // Auth events
  LOGIN = 'login',
  REGISTER = 'register',
  LOGOUT = 'logout',
  FORGOT_PASSWORD = 'forgot_password',
  RESET_PASSWORD = 'reset_password',

  // Post events
  CREATE_POST = 'create_post',
  EDIT_POST = 'edit_post',
  DELETE_POST = 'delete_post',
  PUBLISH_POST = 'publish_post',
  SCHEDULE_POST = 'schedule_post',

  // Integration events
  CONNECT_INTEGRATION = 'connect_integration',
  DISCONNECT_INTEGRATION = 'disconnect_integration',
  UPDATE_INTEGRATION = 'update_integration',

  // Billing events
  UPGRADE_PLAN = 'upgrade_plan',
  DOWNGRADE_PLAN = 'downgrade_plan',
  CANCEL_SUBSCRIPTION = 'cancel_subscription',
  InitiateCheckout = 'initiate_checkout',

  // Other events
  VIEW_PAGE = 'view_page',
  CLICK_BUTTON = 'click_button',
  SUBMIT_FORM = 'submit_form',
}
