# Keep the Ball Up (HTML5 build from rc-car-sumo-web/keep-html5) for other portals: the CrazyGames SDK loader is replaced by a small
# stand-in with the same calls (window.CrazyGames.SDK) that sends ad requests to the portal's own SDK. The live game is not touched.
# Run: python3 tools/make_ktbu.py <gd|gm> <gameId> <out.zip>      (source: /home/claude/erencakmakhtc-art/rc-car-sumo-web/keep-html5)
import os, re, shutil, sys, zipfile
P, GID, Z = sys.argv[1], sys.argv[2], sys.argv[3]
SRC = '/home/claude/erencakmakhtc-art/rc-car-sumo-web/keep-html5'; OUT = f'/tmp/ktbu-{P}'
shutil.rmtree(OUT, ignore_errors=True); shutil.copytree(SRC, OUT)
p = os.path.join(OUT, 'index.html'); s = open(p, encoding='utf-8').read()
a = s.index('      (function () {\n        var crazy = false;'); b = s.index('      // oyun dosyaları paralel iner')
if P == 'gd':
    load = ('window["GD_OPTIONS"] = { gameId: "' + GID + '", onEvent: function (e) { var f = window.__pEv; if (f) f(e.name); } };\n'
            "(function (d, s, id) { var js, fjs = d.getElementsByTagName(s)[0]; if (d.getElementById(id)) return; js = d.createElement(s); js.id = id; js.src = 'https://html5.api.gamedistribution.com/main.min.js'; fjs.parentNode.insertBefore(js, fjs); }(document, 'script', 'gamedistribution-jssdk'));\n"
            "function showAd(rw) { var S = window.gdsdk; if (!S || typeof S.showAd !== 'function') return null; return S.showAd(rw ? 'rewarded' : undefined); }\n")
else:
    load = ('window["SDK_OPTIONS"] = { gameId: "' + GID + '", onEvent: function (a) { var f = window.__pEv; if (f) f(a.name); } };\n'
            "(function (a, b, c) { var d = a.getElementsByTagName(b)[0]; if (a.getElementById(c)) return; a = a.createElement(b); a.id = c; a.src = 'https://api.gamemonetize.com/sdk.js'; d.parentNode.insertBefore(a, d); }(document, 'script', 'gamemonetize-sdk'));\n"
            "function showAd(rw) { var S = window.sdk; if (rw || !S || typeof S.showBanner !== 'function') return null; S.showBanner(); return 'sent'; }\n")
shim = '''      // portal SDK in place of the CrazyGames one: the game keeps calling window.CrazyGames.SDK, and its ad requests go to this portal
      (function () {
''' + load + '''        var cur = null;
        function end(ok) { var c = cur; cur = null; if (!c) return; try { (ok ? c.adFinished : c.adError) && (ok ? c.adFinished() : c.adError()); } catch (e) {} }
        window.__pEv = function (n) { if (n === 'SDK_GAME_PAUSE') { if (cur && cur.adStarted) try { cur.adStarted(); } catch (e) {} } else if (n === 'SDK_GAME_START') end(true); };
        var noop = function () {};
        window.CrazyGames = { SDK: {
          environment: 'local', init: function () { return Promise.resolve(); }, data: null,
          game: { settings: { muteAudio: false }, addSettingsChangeListener: noop, isInstantMultiplayer: false, gameplayStart: noop, gameplayStop: noop, happytime: noop },
          user: { getUser: function () { return Promise.resolve(null); }, addAuthListener: noop },
          ad: { requestAd: function (type, cb) {
            cb = cb || {}; if (cur) { try { cb.adError && cb.adError(); } catch (e) {} return; }
            cur = cb; var r = null; try { r = showAd(type === 'rewarded'); } catch (e) { r = null; }
            if (!r) { cur = null; try { cb.adError && cb.adError(); } catch (e) {} return; }
            if (r && r.then) r.then(function () { setTimeout(function () { end(true); }, 300); }, function () { end(false); });
            setTimeout(function () { if (cur === cb) end(false); }, 60000);
          } } } };
        window.kkCrazyInit = Promise.resolve();
      })();
'''
s = s[:a] + shim + s[b:]
open(p, 'w', encoding='utf-8').write(s)
with zipfile.ZipFile(Z, 'w', zipfile.ZIP_DEFLATED, compresslevel=9) as zf:
    for root, dirs, files in os.walk(OUT):
        dirs.sort(); rel = os.path.relpath(root, OUT)
        if rel != '.': zf.write(root, rel + '/')
        for f in sorted(files):
            fp = os.path.join(root, f); zf.write(fp, os.path.relpath(fp, OUT))
print('ok', os.path.getsize(Z))
