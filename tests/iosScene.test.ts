import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

test('Expo scene starts React once with the installed SDK template', async () => {
  const plugin = require('../plugins/withIosSceneLifecycle');
  const { mods } = plugin({ name: 'Cozy Room', slug: 'cozy-room' });
  const contents = execFileSync('tar', ['-xOf', 'node_modules/expo/template.tgz',
    'package/ios/HelloWorld/AppDelegate.swift'], { encoding: 'utf8' });
  const apply = async (source: string) => (await mods.ios.appDelegate({
    modRequest: {}, modResults: { language: 'swift', contents: source },
  })).modResults.contents;
  const result = await apply(contents);
  assert.equal(await apply(result), result);
  assert.match(result, /ExpoReactNativeFactoryProvider/);
  assert.doesNotMatch(result, /startReactNative|window = UIWindow/);
  const plist = (await mods.ios.infoPlist({modRequest: {}, modResults: {}})).modResults;
  const role = plist.UIApplicationSceneManifest.UISceneConfigurations.UIWindowSceneSessionRoleApplication;
  const delegate = readFileSync('node_modules/expo/ios/AppDelegates/ExpoAppSceneDelegate.swift', 'utf8');
  assert.ok(delegate.includes('@objc(' + role[0].UISceneDelegateClassName + ')'));
  assert.match(delegate, /factory\.startReactNative/);
});
