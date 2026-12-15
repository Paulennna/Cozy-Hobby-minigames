const { withAppDelegate, withInfoPlist } = require('expo/config-plugins');

// SDK 57 ships the delegate but its default template still starts React in AppDelegate.
module.exports = function withIosSceneLifecycle(config) {
  config = withInfoPlist(config, (mod) => {
    mod.modResults.UIApplicationSceneManifest = {
      UIApplicationSupportsMultipleScenes: false,
      UISceneConfigurations: {
        UIWindowSceneSessionRoleApplication: [{
          UISceneConfigurationName: 'Default Configuration',
          UISceneDelegateClassName: 'EXExpoAppSceneDelegate',
        }],
      },
    };
    return mod;
  });

  return withAppDelegate(config, (mod) => {
    const file = mod.modResults;
    const legacy = /#if os\(iOS\) \|\| os\(tvOS\)\s+window = UIWindow\(frame: UIScreen\.main\.bounds\)\s+factory\.startReactNative\(\s*withModuleName: "main",\s*in: window,\s*launchOptions: launchOptions\)\s*#endif/;
    const updated = file.contents
      .replace('class AppDelegate: ExpoAppDelegate {',
        'class AppDelegate: ExpoAppDelegate, ExpoReactNativeFactoryProvider {')
      .replace(legacy, '    // EXExpoAppSceneDelegate creates the window and starts React Native.');
    if (file.language !== 'swift' ||
        !updated.includes('ExpoReactNativeFactoryProvider') ||
        !updated.includes('reactNativeFactory = factory') ||
        updated.includes('.startReactNative(')) {
      throw new Error('Unexpected iOS AppDelegate template. Review scene startup before building.');
    }
    file.contents = updated;
    return mod;
  });
};
