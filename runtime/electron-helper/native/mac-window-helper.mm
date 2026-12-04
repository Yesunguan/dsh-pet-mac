/**
 * macOS native helper for desktop pet windows.
 *
 * Sets NSWindowCollectionBehaviorStationary (plus CanJoinAllSpaces / FullScreenAuxiliary /
 * IgnoresCycle / CanJoinAllApplications on macOS 13+) and disables hide-on-deactivate so
 * clicking blank desktop wallpaper ("Click wallpaper to reveal desktop" / Expose Show Desktop)
 * does not sweep away floating pet windows.
 */
#define NAPI_VERSION 8
#include <AvailabilityMacros.h>
#include <Cocoa/Cocoa.h>
#include <node_api.h>

static napi_value MakeStationary(napi_env env, napi_callback_info info) {
  size_t argc = 1;
  napi_value argv[1];
  napi_status st = napi_get_cb_info(env, info, &argc, argv, NULL, NULL);
  if (st != napi_ok || argc < 1) return NULL;

  bool isBuf = false;
  if (napi_is_buffer(env, argv[0], &isBuf) != napi_ok || !isBuf) {
    napi_throw_type_error(env, NULL, "Expected Electron nativeWindowHandle Buffer");
    return NULL;
  }

  void* data = NULL;
  size_t len = 0;
  if (napi_get_buffer_info(env, argv[0], &data, &len) != napi_ok || !data || len < sizeof(void*)) {
    return NULL;
  }

  NSView* __unsafe_unretained view = *reinterpret_cast<NSView* __unsafe_unretained*>(data);
  if (!view) return NULL;
  NSWindow* win = [view window];
  if (!win) return NULL;

  NSWindowCollectionBehavior behavior =
    NSWindowCollectionBehaviorCanJoinAllSpaces |
    NSWindowCollectionBehaviorStationary |
    NSWindowCollectionBehaviorIgnoresCycle |
    NSWindowCollectionBehaviorFullScreenAuxiliary;
#ifdef MAC_OS_VERSION_13_0
  if (@available(macOS 13.0, *)) {
    behavior |= NSWindowCollectionBehaviorCanJoinAllApplications;
  }
#endif

  [win setCanHide:NO];
  [win setHidesOnDeactivate:NO];
  [win setCollectionBehavior:behavior];
  return NULL;
}

static napi_value Init(napi_env env, napi_value exports) {
  napi_value fn;
  if (napi_create_function(env, "makeStationary", NAPI_AUTO_LENGTH, MakeStationary, NULL, &fn) == napi_ok) {
    napi_set_named_property(env, exports, "makeStationary", fn);
  }
  return exports;
}

NAPI_MODULE(NODE_GYP_MODULE_NAME, Init)
