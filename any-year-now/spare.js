// Stations that play little else than one decade, found by listening. The radio falls back on them when the service cannot be reached: name, country, town, time zone, stream, may be processed (1), home page.
const SPARE = {
  30: [
    ["Positively 1930's", 'AE', 'Dubai', 'Asia/Dubai', 'https://streaming.positivity.radio/pr/1930/icecast.audio', 1, 'https://play.positivity.radio/'],
    ["Greatest Hits 1930's", 'AE', 'Dubai', 'Asia/Dubai', 'https://drive.uber.radio/uber/boomerang1930s/icecast.audio', 1, 'https://greatesthits.radio/'],
    ['Radio Twente Gold', 'NL', 'Overijssel', 'Europe/Amsterdam', 'https://c18.radioboss.fm:8403/stream', 1, 'https://www.twentegold.nl/'],
    ['Malvern Radio JRS', 'GB', 'Great Malvern', 'Europe/London', 'https://cast2.asurahosting.com/proxy/malvernradiojrs/stream', 1, 'https://pumpkinfm.com/'],
  ],
  40: [
    ["Positively 1940's", 'AE', 'Dubai', 'Asia/Dubai', 'https://streaming.positivity.radio/pr/1940/icecast.audio', 1, 'https://play.positivity.radio/'],
    ["Boomerang 40's", 'AE', 'Dubai', 'Asia/Dubai', 'https://drive.uber.radio/uber/boomerang1940s/icecast.audio', 1, 'https://boomerang.radio/'],
    ['1940’s Shanghai', 'CN', '', 'Asia/Shanghai', 'https://radio.nitro-server.uk/listen/1940sshanghaioldtimesmusicradio/radio.mp3', 1, 'https://radio.nitro-server.uk/public/1940sshanghaioldtimesmusicradio'],
    ['m4d Radio 1940s', 'GB', '', 'Europe/London', 'https://s2.radio.co/sf0e4f0fe8/listen', 1, 'https://www.m4dradio.com/'],
    ['1940s Radio HS', 'GB', 'England', 'Europe/London', 'https://cast2.asurahosting.com/proxy/1940sradio/stream', 1, 'https://pumpkinfm.com/'],
  ],
  50: [
    ["Positively 1950's", 'AE', 'Dubai', 'Asia/Dubai', 'https://streaming.positivity.radio/pr/1950/icecast.audio', 1, 'https://play.positivity.radio/'],
    ["Greatest Hits 1950's", 'AE', 'Dubai', 'Asia/Dubai', 'https://drive.uber.radio/uber/boomerang1950s/icecast.audio', 1, 'https://greatesthits.radio/'],
    ['0N 50s on Radio', 'DE', 'Hof', 'Europe/Berlin', 'https://0n-50s.radionetz.de/0n-50s.mp3', 1, 'http://www.0nradio.com/'],
    ['RMF 50s', 'PL', '', 'Europe/Warsaw', 'https://rs101-krk.rmfstream.pl/50S', 1, 'https://www.rmf.fm/'],
    ['Easy 50s', 'GB', '', 'Europe/London', 'https://streaming.exclusive.radio/uber/easy50/icecast.audio', 1, 'https://easy.radio/station/47/658'],
    ['m4d Radio 1950s', 'GB', '', 'Europe/London', 'https://streaming.radio.co/s188ef6afc/listen', 1, 'https://www.m4dradio.com/'],
  ],
  60: [
    ['Revolution 6', 'US', 'Fort Collins', 'America/Denver', 'https://streams.loudspeaker.org/listen/revolution-6/rev6', 1, 'https://revolution6.org/'],
    ['HD Radio - Rock & Roll', 'US', '', '', 'https://hdrockandroll-rfritschka.radioca.st/stream', 1, 'https://hd-radio.net/rock-n-roll/'],
    ['Rádio Studio Souto - The Beatles', 'BR', 'Goiás', 'America/Sao_Paulo', 'https://centova5.transmissaodigital.com:20001/;', 1, 'https://studiosouto.com/'],
    ['m4d Radio 1960s', 'GB', '', 'Europe/London', 'https://streaming.radio.co/sba397e5cb/listen', 1, 'https://www.m4dradio.com/'],
  ],
  70: [
    ['Muskegon Channel Radio', 'US', 'Muskegon', 'America/Detroit', 'https://muskegonchannelradio.radioca.st/stream', 1, 'https://muskegonchannel.com/'],
    ['Retro 70s free', 'US', '', '', 'https://xfiniteradio.online/listen/retro_70s_free/radio.mp3', 1, 'https://xfiniteradio.com/'],
    ['Totally 70s Radio', 'GB', 'London', 'Europe/London', 'https://totallyradionetwork.co.uk/listen/totally70sradio/radio.mp3', 1, 'https://totallyradionetwork.com/'],
    ['m4d Radio 1970s', 'GB', '', 'Europe/London', 'https://streamer.radio.co/sa37ec8d4a/listen', 1, 'https://www.m4dradio.com/'],
  ],
  80: [
    ['Made in 80', 'FR', '', 'Europe/Paris', 'https://stream2.madein80.live/listen/madein80/play.mp3', 1, 'https://madein80.fr/'],
    ['Magic FM 80s Hits', 'RO', '', 'Europe/Bucharest', 'https://live.kissfm.ro/Magic-80s', 1, 'https://www.magicfm.ro/magic-80s-hits'],
    ['The Mix Radio 80s', 'GB', '', 'Europe/London', 'https://tmr80s.radioca.st/stream', 1, 'https://www.themixradio.co.uk/'],
    ['m4d Radio 1980s', 'GB', '', 'Europe/London', 'https://s5.radio.co/s62e95ff38/listen', 1, 'https://www.m4dradio.com/'],
  ],
  90: [
    ['Radio Energia Dance', 'BR', '', 'America/Sao_Paulo', 'https://s05.w3bserver.com:20025/;', 1, 'https://www.radioenergiadance.com/'],
    ['Happy Rave Radio', 'DE', '', 'Europe/Berlin', 'https://happyrave-rex.radioca.st/stream', 1, 'https://www.happyraveradio.com/'],
    ['PulsRadio - 90', 'FR', 'Normandy', 'Europe/Paris', 'https://sc4.gergosnet.com/puls90HD.mp3', 1, 'https://www.pulsradio.com/90/'],
    ["Dance 90's", 'HU', 'Budapest', 'Europe/Budapest', 'https://mediagw.e-tiger.net/stream/zc06?ver=887687', 1, 'https://coolfm.hu/'],
    ['Sle Radio Rave', 'GB', '', 'Europe/London', 'https://sleradiogroup.com/listen/sle_radio_rave/radio.mp3', 1, 'https://sleradio.com/'],
  ],
  '00': [
    ['PulsRadio 2000', 'FR', '', 'Europe/Paris', 'https://sc7.gergosnet.com/puls00HD.mp3', 1, 'https://www.pulsradio.com/fr/2000/'],
    ["Rewind 2000's", 'PT', 'Lisbon', 'Europe/Lisbon', 'https://2000.streeemer.com/listen/2000s/radio.aac', 1, 'https://mytuner-radio.com/radio/rewind-2000s-492677/'],
    ['Radio Noise 2000s', 'RO', 'Bucharest', 'Europe/Bucharest', 'https://2000slive.radionoise.ro:9122/stream', 1, 'https://www.radionoise.ro/'],
    ['Rádio Dance Music Anos 2000', 'BR', 'São Paulo', 'America/Sao_Paulo', 'https://cloud1.cdnseguro.com:2190/;', 1, 'https://www.dancemusic2000.com/'],
    ['Beats Central', 'GB', '', 'Europe/London', 'https://radio.beatscentral.co.uk/listen/ukg/radio.mp3', 1, 'http://beatscentral.co.uk/'],
  ],
  10: [
    ['Radio Terminal', 'SI', '', 'Europe/Ljubljana', 'https://air.radioterminal.si/live', 1, 'https://radioterminal.si/'],
    ['Kiss Hits From The 10s', 'RO', '', 'Europe/Bucharest', 'https://live.kissfm.ro/kiss.hits.from.the.10s', 1, 'https://www.kissfm.ro/hitsfromthe10s'],
    ['Edit GR', 'GR', '', 'Europe/Athens', 'https://sc.cast-control.eu:8054/stream', 1, 'http://editradio.gr/'],
    ['London House Radio', 'GB', '', 'Europe/London', 'https://stream.ldnhouseradio.net/listen/live/radio.mp3', 1, 'https://ldnhouseradio.net/'],
  ],
  20: [
    ['Beats K-Pop', 'BR', 'São Paulo', 'America/Sao_Paulo', 'https://stm30.xcast.com.br:11966/stream', 1, 'https://beatsfm.com.br/radio/kpop'],
    ['Ice Radio Waldkraiburg 6 Club Dance', 'DE', '', 'Europe/Berlin', 'https://irw.tunefm.de:8510/stream', 1, 'https://irwradio.de/'],
    ['Tripletail FM', 'CA', '', '', 'https://radio.blueberry.coffee/listen/tripletail/radio.mp3', 1, 'https://tripletail.blueberry.coffee/'],
    ['Mettaswara Hits', 'ID', '', '', 'https://mettaswara.com:8700/hits', 1, 'https://radiostream.novawap.com/'],
    ['Dance UK', 'GB', '', 'Europe/London', 'https://dancestream.danceradiouk.com/stream/1/', 1, 'https://danceuk.danceradiouk.com/'],
  ],
};
