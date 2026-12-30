/* Immersive Dashboard: full-screen home control page for Home Assistant.
 * Rooms are Home Assistant areas, their photos are the area pictures and scenes are normal
 * Home Assistant scenes. Only the few choices HA has no place for are kept by the integration. */
const PT = {
  modes: { off: 'Desligado', auto: 'Auto', cool: 'Frio', heat: 'Quente', dry: 'Seco', fan_only: 'Ventilar', heat_cool: 'Auto' },
  alarm: { disarmed: 'Desarmado', armed_away: 'Armado', armed_home: 'Armado em casa', armed_night: 'Armado noite', armed_vacation: 'Armado férias', arming: 'Armando…', pending: 'Pendente', triggered: 'Disparado', unavailable: 'Indisponível', unknown: 'Desconhecido' },
  svc: { appletv: ['Apple TV', 'Apple TV'], tv: ['TV', 'TV'], audio: ['Áudio', 'Áudio'], cover: ['Persianas', 'Cortinas'], climate: ['Clima', 'Clima'], camera: ['Câmeras', 'Câmeras'], security: ['Segurança', 'Segurança'], light: ['Iluminação', 'Luzes'] },
  av: 'Áudio e vídeo', avHint: 'Diga como os aparelhos estão ligados entre si. Cada fonte vira um serviço no ambiente do último aparelho: tocar no ícone liga tudo e escolhe as entradas.', cables: 'Conexões', newCable: 'Nova conexão', cable: 'Conexão', from: 'De (fonte)', to: 'Para', input: 'Entrada usada', inputHint: 'Escreva o nome da entrada como aparece no Home Assistant.', noInput: 'Não mudar a entrada', services: 'Serviços', service: 'Serviço', noServices: 'Os serviços aparecem aqui quando houver uma conexão.', devices: 'Aparelhos', newDevice: 'Aparelho por comandos', irHint: 'Para aparelhos que só existem no Home Assistant como botões, por exemplo uma TV por infravermelho. Como eles não informam se estão ligados, a página lembra o último comando.', devHintAv: 'Ajustes para casos especiais. Em branco, são usados os comandos do próprio aparelho.',
  choose: 'Escolher…', name: 'Nome', room: 'Ambiente', cmdOn: 'Ligar', cmdOff: 'Desligar', volUp: 'Aumentar volume', volDown: 'Diminuir volume', mute: 'Mudo', volume: 'Volume', wait: 'Espera depois de ligar (segundos)', keepOn: 'Nunca desligar', inputs: 'Entradas', addInput: 'Adicionar entrada', command: 'Comando', icon: 'Ícone', runOn: 'Executar também ao ligar', runOff: 'Executar também ao desligar', nothing: 'Nada', power: 'Ligar ou desligar', starting: 'Ligando…', turningOff: 'Desligando…', noAnswer: 'Sem resposta', padHelp: 'Deslize para navegar, toque para selecionar', play: 'Reproduzir ou pausar', prev: 'Anterior', nextTrack: 'Próxima', needEnds: 'Escolha dois aparelhos diferentes', needRoom: 'Escolha o nome e o ambiente', noRoomAv: 'Sem ambiente: defina o ambiente do último aparelho',
  settings: 'Ajustes', rooms: 'Ambientes', scenes: 'Cenas', back: 'Voltar', close: 'Fechar', noRoom: 'Sem ambiente', home: 'Início', unavailable: 'Indisponível',
  zone: 'zona aberta', zones: 'zonas abertas', menu: 'Menu do Home Assistant', none: 'Nenhum dispositivo disponível', all: 'Todas', seeAll: 'Ver todas', off: 'Desligado', on: 'Ligado', now: 'Atual',
  less: 'Diminuir', more: 'Aumentar', open: 'Abrir', stop: 'Parar', shut: 'Fechar', opened: 'Aberta', closed: 'Fechada', details: 'Detalhes', position: 'Posição', bright: 'Brilho', lights: 'Luzes', litUp: 'ligada',
  failed: 'Não foi possível executar o comando', offline: 'dispositivo indisponível', offlines: 'dispositivos indisponíveis',
  device: 'Ajustes do Dispositivo', areas: 'Áreas do Home Assistant', voice: 'Voz', users: 'Usuários', editRooms: 'Ambientes e fotos', photo: 'Trocar foto', addPhoto: 'Adicionar foto', noPhoto: 'Remover foto', uploading: 'Enviando foto…', saved: 'Salvo', saveFail: 'Não foi possível salvar', photoFail: 'Não foi possível usar esta foto',
  homeTitle: 'Nome na tela inicial', upward: 'Mover para cima', downward: 'Mover para baixo', show: 'Mostrar', hidden: 'Oculto', openHa: 'Renomear ou mudar dispositivos', roomHint: 'Os ambientes são as áreas do Home Assistant. Toque na foto para trocar.', devHint: 'Escolha o que aparece neste ambiente.', empty: 'Crie áreas no Home Assistant e coloque seus dispositivos nelas para montar esta página.',
  newScene: 'Nova cena', editScene: 'Editar cena', sceneName: 'Nome da cena', save: 'Salvar', capture: 'Usar estado atual', test: 'Testar', remove: 'Excluir', confirm: 'Tocar de novo', needName: 'Dê um nome à cena', needDev: 'Escolha pelo menos um dispositivo', loading: 'Carregando…', noScenes: 'Nenhuma cena ainda. Toque em + para criar a primeira.', pick: 'Marque os dispositivos e escolha como cada um deve ficar.', captured: 'Estado atual copiado', deleted: 'Cena excluída', fixed: 'Esta cena vem de outra integração. Aqui você pode mudar a foto e a posição.', of: 'de', include: 'Incluir', last: 'Último nível', language: 'Idioma da página', auto: 'Automático',
};
const EN = {
  modes: { off: 'Off', auto: 'Auto', cool: 'Cool', heat: 'Heat', dry: 'Dry', fan_only: 'Fan', heat_cool: 'Auto' },
  alarm: { disarmed: 'Disarmed', armed_away: 'Armed', armed_home: 'Armed home', armed_night: 'Armed night', armed_vacation: 'Armed vacation', arming: 'Arming…', pending: 'Pending', triggered: 'Triggered', unavailable: 'Unavailable', unknown: 'Unknown' },
  svc: { appletv: ['Apple TV', 'Apple TV'], tv: ['TV', 'TV'], audio: ['Audio', 'Audio'], cover: ['Shades', 'Shades'], climate: ['Climate', 'Climate'], camera: ['Cameras', 'Cameras'], security: ['Security', 'Security'], light: ['Lighting', 'Lights'] },
  av: 'Audio and video', avHint: 'Describe how the devices are connected. Each source becomes a service in the room of the last device: tapping its icon turns everything on and selects the inputs.', cables: 'Connections', newCable: 'New connection', cable: 'Connection', from: 'From (source)', to: 'To', input: 'Input used', inputHint: 'Write the input name as Home Assistant shows it.', noInput: 'Leave the input alone', services: 'Services', service: 'Service', noServices: 'Services appear here once there is a connection.', devices: 'Devices', newDevice: 'Device made of commands', irHint: 'For devices that only exist in Home Assistant as buttons, such as an infrared TV. They cannot report whether they are on, so the page remembers the last command.', devHintAv: 'Adjustments for special cases. Left empty, the commands of the device itself are used.',
  choose: 'Choose…', name: 'Name', room: 'Room', cmdOn: 'Turn on', cmdOff: 'Turn off', volUp: 'Volume up', volDown: 'Volume down', mute: 'Mute', volume: 'Volume', wait: 'Wait after turning on (seconds)', keepOn: 'Never turn off', inputs: 'Inputs', addInput: 'Add input', command: 'Command', icon: 'Icon', runOn: 'Also run when turning on', runOff: 'Also run when turning off', nothing: 'Nothing', power: 'Turn on or off', starting: 'Turning on…', turningOff: 'Turning off…', noAnswer: 'No answer', padHelp: 'Swipe to move, tap to select', play: 'Play or pause', prev: 'Previous', nextTrack: 'Next', needEnds: 'Choose two different devices', needRoom: 'Choose the name and the room', noRoomAv: 'No room: give the last device a room',
  settings: 'Settings', rooms: 'Rooms', scenes: 'Scenes', back: 'Back', close: 'Close', noRoom: 'No room', home: 'Home', unavailable: 'Unavailable',
  zone: 'open zone', zones: 'open zones', menu: 'Home Assistant menu', none: 'No devices available', all: 'All', seeAll: 'See all', off: 'Off', on: 'On', now: 'Now',
  less: 'Decrease', more: 'Increase', open: 'Open', stop: 'Stop', shut: 'Close', opened: 'Open', closed: 'Closed', details: 'Details', position: 'Position', bright: 'Brightness', lights: 'Lights', litUp: 'on',
  failed: 'The command could not be sent', offline: 'device unavailable', offlines: 'devices unavailable',
  device: 'Device settings', areas: 'Home Assistant areas', voice: 'Voice', users: 'Users', editRooms: 'Rooms and photos', photo: 'Change photo', addPhoto: 'Add photo', noPhoto: 'Remove photo', uploading: 'Uploading photo…', saved: 'Saved', saveFail: 'Could not save', photoFail: 'This photo could not be used',
  homeTitle: 'Name on the home screen', upward: 'Move up', downward: 'Move down', show: 'Show', hidden: 'Hidden', openHa: 'Rename or move devices', roomHint: 'Rooms are your Home Assistant areas. Tap a photo to change it.', devHint: 'Choose what appears in this room.', empty: 'Create areas in Home Assistant and put your devices in them to build this page.',
  newScene: 'New scene', editScene: 'Edit scene', sceneName: 'Scene name', save: 'Save', capture: 'Use current state', test: 'Test', remove: 'Delete', confirm: 'Tap again', needName: 'Give the scene a name', needDev: 'Choose at least one device', loading: 'Loading…', noScenes: 'No scenes yet. Tap + to create the first one.', pick: 'Tick the devices and choose how each one should be.', captured: 'Current state copied', deleted: 'Scene deleted', fixed: 'This scene comes from another integration. Here you can change its photo and position.', of: 'of', include: 'Include', last: 'Last level', language: 'Page language', auto: 'Automatic',
};
let T = EN;
const OFF = ['off', 'standby', 'unavailable', 'unknown'];
const NONE = '_none';
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const svg = (vb, body, w = 44) => `<svg viewBox="0 0 ${vb}" width="${w}" height="${w}" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
const rays = Array.from({ length: 28 }, (_, i) => {
  const a = (i / 28) * Math.PI * 2, r = 19.5 + [2.2, 4.4, 1.4, 3.4][i % 4];
  return `M${(24 + 17.5 * Math.cos(a)).toFixed(1)} ${(24 + 17.5 * Math.sin(a)).toFixed(1)}L${(24 + r * Math.cos(a)).toFixed(1)} ${(24 + r * Math.sin(a)).toFixed(1)}`;
}).join('');
const IC = {
  light: svg('44 44', '<path d="M16.5 30.5c0-4.2-6-7.6-6-15.300a11.500 11.500 0 0 1 23 0c0 7.700-6 11.100-6 15.300z"/><path d="M17 34.500h10M18 38.500h8" stroke-width="2.600"/>'),
  cover: svg('44 44', '<path d="M5 8h34M5 36h34" stroke-width="2"/><path d="M8 9h28v26H8z" fill="currentColor"/>'),
  climate: svg('44 44', '<path d="M18 25V9a4 4 0 0 1 8 0v16a8 8 0 1 1-8 0z"/><path d="M22 14v18" stroke-width="3"/><circle cx="22" cy="32" r="4" fill="currentColor"/>'),
  audio: svg('48 48', `<path d="${rays}"/><path d="M20 30V18.500l9-2V28"/><circle cx="18" cy="30" r="2.200" fill="currentColor"/><circle cx="27" cy="28" r="2.200" fill="currentColor"/>`, 50),
  camera: svg('44 44', '<path d="M7 10l28 7-3 9-9-2-3 4-14-4z" fill="currentColor"/><path d="M36 20l4 1-2 6-4-1M18 28l-5 7H5M5 31v8"/>'),
  security: svg('44 44', '<path d="M22 5c4 3 9 4 13 4 0 13-2 23-13 29C11 32 9 22 9 9c4 0 9-1 13-4z"/>'),
  secoff: svg('44 44', '<path d="M22 5c4 3 9 4 13 4 0 13-2 23-13 29C11 32 9 22 9 9c4 0 9-1 13-4zM7 5l30 34"/>'),
  sliders: svg('24 24', '<path d="M3 6h9M16 6h5M3 12h3M10 12h11M3 18h10M17 18h4"/><circle cx="14" cy="6" r="1.500" fill="currentColor"/><circle cx="8" cy="12" r="1.500" fill="currentColor"/><circle cx="15" cy="18" r="1.500" fill="currentColor"/>', 26),
  globe: svg('24 24', '<circle cx="12" cy="12" r="9.500"/><path d="M2.500 12h19M12 2.500c-6 5-6 14 0 19M12 2.500c6 5 6 14 0 19M4.500 7h15M4.500 17h15M12 2.500v19" stroke-width="1"/>', 24),
  down: svg('24 24', '<path d="M4 8l8 8 8-8"/>', 26), up: svg('24 24', '<path d="M4 16l8-8 8 8"/>', 22), dn: svg('24 24', '<path d="M4 8l8 8 8-8"/>', 22),
  stop: svg('24 24', '<path d="M7 7h10v10H7z" fill="currentColor"/>', 20),
  back: svg('24 24', '<path d="M15 4l-8 8 8 8"/>', 26), next: svg('24 24', '<path d="M9 4l8 8-8 8"/>', 26),
  plus: svg('24 24', '<path d="M12 3v18M3 12h18"/>', 24), minus: svg('24 24', '<path d="M3 12h18"/>', 24),
  home: svg('24 24', '<path d="M2.500 12L12 3l9.500 9M5 11v10h5v-6h4v6h5V11z" fill="currentColor"/>', 27),
  cam: svg('24 24', '<path d="M3 7h4l2-3h6l2 3h4v13H3z"/><circle cx="12" cy="13" r="4"/>', 24),
  eye: svg('24 24', '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>', 24),
  noeye: svg('24 24', '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM4 20L20 4"/>', 24),
  check: svg('24 24', '<path d="M5 12.500l4.500 4.500L19 7.500" stroke-width="2.200"/>', 20),
  edit: svg('24 24', '<circle cx="5" cy="12" r="1.600" fill="currentColor"/><circle cx="12" cy="12" r="1.600" fill="currentColor"/><circle cx="19" cy="12" r="1.600" fill="currentColor"/>', 26),
  tv: svg('44 44', '<path d="M5 9h34v22H5zM15 36h14"/>'),
  power: svg('24 24', '<path d="M12 3v9M7 6a8 8 0 1 0 10 0"/>', 26),
  play: svg('24 24', '<path d="M4 5l9 7-9 7z" fill="currentColor"/><path d="M17 5v14M21 5v14" stroke-width="2"/>', 28),
  prev: svg('24 24', '<path d="M19 5l-10 7 10 7z" fill="currentColor"/><path d="M5 5v14" stroke-width="2"/>', 26), skip: svg('24 24', '<path d="M5 5l10 7-10 7z" fill="currentColor"/><path d="M19 5v14" stroke-width="2"/>', 26),
  mute: svg('24 24', '<path d="M3 9h4l5-4v14l-5-4H3z" fill="currentColor"/><path d="M16 9l5 6M21 9l-5 6"/>', 24), vol: svg('24 24', '<path d="M3 9h4l5-4v14l-5-4H3z" fill="currentColor"/><path d="M15.500 9a4.500 4.500 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/>', 24),
  gear: '<ha-icon icon="mdi:cog"></ha-icon>',
  appletv: '<span class="atv"><ha-icon icon="mdi:apple"></ha-icon>tv</span>',
};
const SVC = ['appletv', 'tv', 'audio', 'cover', 'climate', 'camera', 'security', 'light'];
const AV = ['appletv', 'tv', 'audio'];
// What each kind of remote control calls its keys.
const KEYS = {
  apple_tv: { up: 'up', down: 'down', left: 'left', right: 'right', select: 'select', menu: 'menu', home: 'home', play: 'play_pause' },
  androidtv_remote: { up: 'DPAD_UP', down: 'DPAD_DOWN', left: 'DPAD_LEFT', right: 'DPAD_RIGHT', select: 'DPAD_CENTER', menu: 'BACK', home: 'HOME', play: 'MEDIA_PLAY_PAUSE' },
  roku: { up: 'up', down: 'down', left: 'left', right: 'right', select: 'select', menu: 'back', home: 'home', play: 'play' },
  samsungtv: { up: 'KEY_UP', down: 'KEY_DOWN', left: 'KEY_LEFT', right: 'KEY_RIGHT', select: 'KEY_ENTER', menu: 'KEY_RETURN', home: 'KEY_HOME' },
  // These take keys through their media player.
  webostv: { up: 'UP', down: 'DOWN', left: 'LEFT', right: 'RIGHT', select: 'ENTER', menu: 'BACK', home: 'HOME' },
  kodi: { up: 'Input.Up', down: 'Input.Down', left: 'Input.Left', right: 'Input.Right', select: 'Input.Select', menu: 'Input.Back', home: 'Input.Home' },
};
const KEYCALL = { webostv: ['button', 'button'], kodi: ['call_method', 'method'] };
const COMMANDS = ['button', 'input_button', 'script', 'scene'];
const DOMAINS = ['light', 'cover', 'climate', 'media_player', 'camera'];
const DOORS = ['door', 'garage_door', 'window', 'opening'];
// Covers that let people in: never moved as part of a group, only when picked one by one.
const GATES = ['garage', 'gate', 'door'];
const kindOf = (id) => id.split('.')[0];
// Colour the light had when it was captured; brightness is edited on its own.
const COLOR = { color_temp: ['color_temp_kelvin'], hs: ['hs_color'], rgb: ['rgb_color'], rgbw: ['rgbw_color'], rgbww: ['rgbww_color'], xy: ['xy_color'] };

const CSS = `
:host{display:block;position:relative;height:100vh;height:100dvh;overflow:hidden;background:#0d0d0d;color:#fff;font-family:Montserrat,"Avenir Next","Segoe UI",Roboto,sans-serif;font-weight:400;-webkit-font-smoothing:antialiased;user-select:none;-webkit-user-select:none;container-type:inline-size}
*{box-sizing:border-box}
svg{display:block;flex:none}
button{font:inherit;color:inherit;background:none;border:0;padding:0;cursor:pointer;-webkit-tap-highlight-color:transparent}
button:focus-visible,input:focus-visible{outline:2px solid #ff6a1f;outline-offset:-2px}
button:disabled{opacity:.4;cursor:default}
#root,.layer,.fill{position:absolute;inset:0}
.layer{overflow:hidden;background:#0d0d0d;display:flex;flex-direction:column}
.bg{position:absolute;inset:0;overflow:hidden;background:#2a2a2c center/cover}
.bg img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0}.bg img.on{opacity:1}.bg img.fade{transition:opacity .35s ease-out}
.bg.blur{inset:-30px;filter:blur(6px)}
.haze{position:absolute;inset:0;background:linear-gradient(180deg,rgba(66,66,68,.5),rgba(50,48,46,.16) 34%,rgba(40,36,33,.24) 62%,rgba(50,42,36,.62))}
.pager{position:absolute;inset:0;display:flex;overflow-x:auto;overflow-y:hidden;scroll-snap-type:x mandatory;scrollbar-width:none;overscroll-behavior-x:none}
.pager::-webkit-scrollbar,.bar::-webkit-scrollbar{display:none}
.page{position:relative;flex:0 0 100%;height:100%;scroll-snap-align:start;scroll-snap-stop:always;overflow:hidden;display:flex;flex-direction:column;background:#0d0d0d;will-change:transform,filter}
.top{position:relative;z-index:3;flex:none;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;height:calc(64px + env(safe-area-inset-top));padding:env(safe-area-inset-top) 0 0}
.top>*:last-child{justify-self:end}
.top .tx{font-size:11.5px;font-weight:500;text-transform:uppercase;padding:20px 28px;justify-self:start;white-space:nowrap}
.top>.tx:last-child{justify-self:end}
.ib{width:52px;height:52px;display:grid;place-items:center;margin:0 10px;--mdc-icon-size:22px}
.ttl{text-align:center;text-transform:uppercase;font-size:11.5px;font-weight:500;line-height:1.7}
.ttl small{display:block;font-size:10px;font-weight:400;color:rgba(255,255,255,.62)}
.sheet .top{background:rgba(255,255,255,.07)}
.hero{position:relative;flex:1;min-height:0;display:flex;flex-direction:column;justify-content:flex-end;padding:0 28px 74px}
.hero h1{margin:0;font-size:36px;line-height:1.15;font-weight:400;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.sec{position:relative;flex:none;width:100%;height:110px;background:rgba(255,255,255,.19);text-align:left;padding:14px 14px 0;font-size:11.5px;font-weight:500}
.sec:active{background:rgba(255,255,255,.28)}
.sec .l{display:flex;align-items:center;gap:4px;margin-left:2px}.sec b{display:block;font-weight:600;margin-top:4px}.sec i{display:block;font-style:normal;font-weight:400;font-size:10.5px;color:rgba(255,255,255,.62);margin-top:5px;min-height:13px}
.barw{position:relative;flex:none}
.bar{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none}
.bar button{flex:0 0 max(25%,0px);scroll-snap-align:start;height:120px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;font-size:11.5px;min-width:0}
.bar button:active{opacity:.55}
.bar .ic{height:50px;display:grid;place-items:center}
.bar .lb{display:flex;align-items:center;gap:5px;white-space:nowrap}
.lb.on:before{content:"";width:6px;height:6px;border-radius:50%;background:#fff}
.pageb .bar{padding-bottom:env(safe-area-inset-bottom)}
.ind{position:absolute;left:0;bottom:0;height:2px;background:#fff;opacity:0;transition:opacity .5s;pointer-events:none}
.atv{display:inline-flex;align-items:center;font-size:27px;font-weight:300;letter-spacing:-.5px;gap:3px;--mdc-icon-size:25px}
.deg{font-size:32px;font-weight:400;letter-spacing:-.5px}.deg sup{font-size:.5em;vertical-align:.7em;line-height:0}
.rooms{position:absolute;inset:0;overflow-y:auto;overscroll-behavior-y:contain;padding:calc(64px + env(safe-area-inset-top)) 0 env(safe-area-inset-bottom);display:grid;grid-template-columns:1fr;align-content:start;gap:3px;background:#0d0d0d}
.rtop{position:absolute;left:0;right:0;top:0;z-index:3;height:calc(64px + env(safe-area-inset-top));padding-top:env(safe-area-inset-top);display:grid;place-items:center;background:rgba(13,13,13,.8)}
.room{position:relative;height:308px;overflow:hidden}
.room .bg:after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.18),rgba(0,0,0,.04) 40%,rgba(0,0,0,.4))}
.room .open{position:absolute;inset:0;width:100%;text-align:left;display:block}
.room .open span{position:absolute;left:36px;top:34px;font-size:24px}
.room .barw{position:absolute;left:0;right:0;bottom:14px}
.room .bar button{height:100px;gap:0;position:relative}.room .deg{font-size:41px}.room .deg sup{font-size:.4em;vertical-align:1em}
.dot{position:absolute;bottom:12px;width:7px;height:7px;border-radius:50%;background:#fff}
.scroll{position:relative;flex:1;min-height:0;overflow-y:auto;overscroll-behavior-y:contain;scrollbar-width:thin;scrollbar-color:rgba(255,255,255,.3) transparent}
.rowr{display:flex;align-items:center;height:70px;padding:0 28px 0 0;font-size:14px;font-weight:500}
.rowr .main{flex:1;min-width:0;height:100%;display:flex;align-items:center;padding:0 16px 0 28px;text-align:left;font-weight:500}
.rowr .main>span:first-child{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.rowr:has(.main:active){background:rgba(255,255,255,.2)}
.dots{font-size:23px;letter-spacing:1.5px;line-height:1}
.pill{flex:none;width:58px;height:36px;border-radius:18px;border:1px solid rgba(255,255,255,.2);font-size:10.5px;font-weight:500;background:rgba(0,0,0,.08);transition:background .2s,color .2s}
.pill[aria-checked=true]{background:#fff;color:#444;border-color:#fff}
.load{background:rgba(17,18,21,.72);margin-bottom:14px;padding:0 21px}
.load .h{display:flex;align-items:center;justify-content:space-between;gap:14px;min-height:70px}
.load .h>div{min-width:0}.load.dim{height:98px;padding-top:12px}.load.dim .h{min-height:24px}
.load .nm{font-size:15px;font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.hint{font-size:11px;color:rgba(255,255,255,.62);margin-top:3px;flex:none}
input[type=range]{-webkit-appearance:none;appearance:none;display:block;width:calc(100% + 10px);height:48px;margin:0 -5px;background:transparent;cursor:pointer;touch-action:pan-y}
input[type=range]::-webkit-slider-runnable-track{height:2px;background:linear-gradient(90deg,#fff var(--p),rgba(255,255,255,.2) var(--p))}
input[type=range]::-moz-range-track{height:2px;background:linear-gradient(90deg,#fff var(--p),rgba(255,255,255,.2) var(--p))}
input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:14px;height:14px;margin-top:-6px;border-radius:50%;background:#fff;border:0}
input[type=range]::-moz-range-thumb{width:14px;height:14px;border:0;border-radius:50%;background:#fff}
.shade1{padding:18px 28px 14px}.shade1 .nm{font-size:14px;font-weight:500}.ends{display:flex;justify-content:space-between;font-size:10.5px;color:rgba(255,255,255,.62);text-transform:uppercase}
.btns{display:flex;gap:8px;flex:none}.cir{width:44px;height:44px;border-radius:50%;display:grid;place-items:center;border:1px solid rgba(255,255,255,.28)}.cir:active{background:#fff;color:#333}
.foot{position:relative;flex:none;display:grid;grid-auto-flow:column;grid-auto-columns:1fr;height:calc(58px + env(safe-area-inset-bottom));padding-bottom:env(safe-area-inset-bottom);background:rgba(255,255,255,.17)}
.foot.blk{background:#0d0d0d}.foot>*{display:grid;place-items:center}.foot .on{color:#ff5e14}.foot .cv svg{width:26px;height:26px}
.clim{position:relative;flex:1;min-height:0;overflow-y:auto;display:flex;flex-direction:column;align-items:center;text-align:center;padding:42px 0 20px}
.clim .now{font-size:24px}.dial{position:relative;width:217px;height:217px;flex:none;border-radius:50%;background:#fff;color:#4a4a4a;margin:78px 0 26px;display:grid;place-items:center;font-size:56px;font-weight:300}
.dial svg{position:absolute;inset:0;width:100%;height:100%}.pm{display:flex;gap:46px}
.modes{display:flex;overflow-x:auto;scrollbar-width:none;justify-content:safe center;gap:4px;padding:0 10px}.modes button{flex:none;padding:0 14px;height:58px;font-size:12px;font-weight:500;color:rgba(255,255,255,.7)}.modes .on{color:#fff;box-shadow:inset 0 -2px #fff}
.set{position:relative;flex:1;min-height:0;overflow-y:auto}
.gradient{background:var(--g)}.card{width:264px;margin:0 auto 26px;background:#fff}.card .ph{position:relative;height:254px;display:flex;justify-content:center;padding-top:62px;font-size:13px;font-weight:500;text-transform:uppercase}
.card .sw{display:grid;place-items:center;height:109px}.card .sw button{width:188px;height:36px;border:1px solid #777;border-radius:18px;color:#333;font-size:11.5px;font-weight:500}
.sh{padding:0 28px 12px;font-size:11.5px;color:rgba(255,255,255,.62);border-bottom:1px solid rgba(255,255,255,.2);text-transform:uppercase}
.li{width:100%;height:57px;display:flex;align-items:center;justify-content:space-between;padding:0 20px 0 28px;font-size:13.5px;text-align:left}.li:active{background:rgba(255,255,255,.15)}.li svg{width:20px;height:20px}
.scn{position:relative;display:block;width:100%;height:176px;margin-bottom:13px;overflow:hidden;text-align:left}
.scn .bg:after{content:"";position:absolute;inset:0;background:rgba(0,0,0,.5)}.scn:active .bg:after{background:rgba(0,0,0,.15)}.scn .bg.blur{inset:-10px;filter:blur(3px)}
.scn .g{position:absolute;left:16px;top:15px;opacity:.75}.scn .t{position:absolute;left:15px;top:72px;font-size:20px}
.scn .b{position:absolute;left:0;right:0;bottom:0;height:63px;background:rgba(40,40,42,.42);padding:7px 14px;font-size:11.5px}.scn .b div{display:flex;gap:12px;height:26px;margin-bottom:7px}.scn .b svg{width:26px;height:26px}
.cam{position:relative;height:240px;width:100%;margin-bottom:3px;display:block;text-align:left}.cam span{position:absolute;left:21px;bottom:16px;font-size:15px;font-weight:500}
.bar .lb{max-width:100%;padding:0 6px}.bar .lb span{overflow:hidden;text-overflow:ellipsis}
.ctl{position:relative;flex:1;min-height:0;display:flex;flex-direction:column;gap:14px;padding:14px 20px calc(20px + env(safe-area-inset-bottom));width:100%;max-width:620px;margin:0 auto}
.ctl .say{flex:none;min-height:38px;text-align:center;font-size:12.5px;line-height:1.5;color:rgba(255,255,255,.8);overflow:hidden}.ctl .say b{display:block;font-size:15px;font-weight:500;color:#fff;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.ctl .say.warn{color:#ffb39a}
.pad{position:relative;flex:1;min-height:120px;border-radius:22px;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.14);touch-action:none;cursor:pointer;display:grid;place-items:center;outline:none}
.pad:focus-visible{border-color:#ff6a1f}.pad.hit{background:rgba(255,255,255,.17)}.pad i{position:absolute;opacity:.4;transition:opacity .25s}.pad[data-d=up] .u,.pad[data-d=down] .d,.pad[data-d=left] .l,.pad[data-d=right] .r{opacity:1;transition:none}
.pad .u{top:14px}.pad .d{bottom:14px}.pad .l{left:14px}.pad .r{right:14px}.pad em{font-style:normal;font-size:11.5px;color:rgba(255,255,255,.55);padding:0 60px;text-align:center;pointer-events:none}
.keys{flex:none;display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:10px}.key{height:60px;border-radius:18px;background:rgba(255,255,255,.13);display:grid;place-items:center;font-size:12.5px;font-weight:500;touch-action:manipulation}.key:active{background:rgba(255,255,255,.32)}.key.on{background:#fff;color:#444}.key svg{pointer-events:none}
.key.flat{background:none;font-size:14px}.art{flex:1;min-height:0;display:grid;place-items:center}.art svg{width:120px;height:120px;opacity:.6}.art img{max-width:100%;max-height:100%;border-radius:12px;min-height:0}
.chips{flex:none;display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;margin:0 -20px;padding:0 20px}.chips::-webkit-scrollbar{display:none}.chips button{flex:none;height:40px;padding:0 16px;border-radius:20px;background:rgba(255,255,255,.13);font-size:12.5px;font-weight:500}.chips .on{background:#fff;color:#444}
.vols{flex:none;display:flex;align-items:center;gap:16px;height:60px}.vols .key{flex:none;width:60px}.vols input{flex:1;min-width:0;width:auto}.vols input:disabled{opacity:.4}.vols output{flex:none;width:28px;text-align:right;font-size:14px;font-weight:500}
.pw.on{color:#fff}.pw{color:rgba(255,255,255,.55)}.pw.wait{animation:pw 1.1s ease-in-out infinite alternate}@keyframes pw{to{opacity:.3}}
.fld select{display:block;width:100%;height:46px;margin-top:4px;background:rgba(0,0,0,.35);color:#fff;border:1px solid rgba(255,255,255,.3);border-radius:10px;padding:0 10px;font:500 14px Montserrat,sans-serif;text-overflow:ellipsis}.fld small{display:block;padding-top:6px;font-size:11px}.lang select{width:auto!important}
.sh.t{padding-top:26px}.two{display:flex;align-items:flex-end}.two .fld{flex:1;min-width:0;padding-right:0}.two .fld+.fld{padding-left:12px}.two .mv{margin:0 8px 4px 0}
.empty{padding:70px 28px;text-align:center;font-size:14px;color:rgba(255,255,255,.75)}
.toast{position:absolute;z-index:9;left:50%;bottom:150px;transform:translateX(-50%);background:#fff;color:#333;font-size:13px;font-weight:500;padding:11px 20px;border-radius:22px;opacity:0;transition:opacity .25s;pointer-events:none;max-width:90%}
.toast.show{opacity:1}
.hero{pointer-events:none}
.card .ph .camb{position:absolute;right:8px;top:8px;margin:0;width:44px;height:44px;color:#fff;filter:drop-shadow(0 1px 2px rgba(0,0,0,.6))}
.scn .open{position:absolute;inset:0;width:100%;text-align:left}.scn .ed{position:absolute;right:4px;top:2px;margin:0}
.ed-note{padding:16px 28px 14px;font-size:12.5px;line-height:1.5;color:rgba(255,255,255,.75)}
.erow{display:flex;align-items:center;gap:4px;min-height:84px;padding:0 10px 0 16px;background:rgba(17,18,21,.72);margin-bottom:3px}
.erow.off .nm,.erow.off .th{opacity:.45}.erow .main{flex:1;min-width:0;min-height:64px;padding:0 12px;text-align:left;display:flex;flex-direction:column;justify-content:center}
.erow .nm{font-size:14px;font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:100%}
.erow .th{position:relative;flex:none;width:88px;height:62px;border-radius:6px;overflow:hidden;display:grid;place-items:center}.erow .th svg{position:relative;filter:drop-shadow(0 1px 2px rgba(0,0,0,.7))}
.mv{flex:none;width:40px;height:52px;display:grid;place-items:center}.mv svg{width:20px;height:20px}
.efoto{position:relative;height:190px;width:100%;display:flex;align-items:flex-end;justify-content:center;padding-bottom:18px;overflow:hidden}.efoto span{position:relative;display:flex;align-items:center;gap:9px;font-size:12.5px;font-weight:500;background:rgba(0,0,0,.45);border-radius:20px;padding:8px 16px}
.fld{display:block;padding:18px 28px 6px;font-size:11px;color:rgba(255,255,255,.7)}.fld input{display:block;width:100%;height:46px;margin-top:4px;background:none;border:0;border-bottom:1px solid rgba(255,255,255,.4);border-radius:0;color:#fff;font:400 20px Montserrat,sans-serif;user-select:text;-webkit-user-select:text}.fld input:focus{outline:none;border-color:#ff6a1f}
.acts{display:flex;flex-wrap:wrap;gap:10px;padding:14px 28px 8px}.act{height:40px;padding:0 18px;border:1px solid rgba(255,255,255,.35);border-radius:20px;font-size:12.5px;font-weight:500;display:flex;align-items:center;gap:6px}.acts.line{padding:0 18px 0 28px;gap:0;align-items:center;font-size:12.5px;color:rgba(255,255,255,.75)}.acts.line span{flex:1}.act:active{background:rgba(255,255,255,.25)}.act.warn{color:#ffb39a;border-color:rgba(255,150,120,.6)}
.grp{width:100%;min-height:58px;padding:0 20px 0 28px;display:flex;align-items:center;justify-content:space-between;font-size:14px;font-weight:500;text-align:left;background:rgba(255,255,255,.09);margin-top:3px}.grp i{font-style:normal;font-weight:400;font-size:12px;color:rgba(255,255,255,.7);display:flex;align-items:center;gap:8px}
.pick{display:flex;align-items:center;gap:12px;min-height:66px;padding:0 21px 0 12px;background:rgba(17,18,21,.72);border-bottom:1px solid rgba(255,255,255,.07)}
.tick{flex:none;width:44px;height:52px;display:grid;place-items:center}.tick b{width:24px;height:24px;border-radius:50%;border:1.500px solid rgba(255,255,255,.55);display:grid;place-items:center}.tick b svg{opacity:0}.tick[aria-checked=true] b{background:#fff;color:#333}.tick[aria-checked=true] b svg{opacity:1}
.pick .bd{flex:1;min-width:0}.pick .nm{font-size:14px;font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pick .val{flex:none;font-size:12px;color:rgba(255,255,255,.8);min-width:38px;text-align:right}
.lang{display:flex;align-items:center;justify-content:space-between}.lang select,.pick select{height:38px;max-width:112px;background:rgba(0,0,0,.35);color:#fff;border:1px solid rgba(255,255,255,.3);border-radius:19px;padding:0 10px;font:500 12px Montserrat,sans-serif}.pick .cir{width:36px;height:36px}.pick .cir svg{width:16px;height:16px}
.pick.dim{padding-top:10px}.pick .cl{display:flex;align-items:center;gap:8px;padding:8px 0 12px}.pick .cl select{margin-left:auto}.card .ph span{text-shadow:0 1px 6px rgba(0,0,0,.7)}.pick input[type=range]{height:40px}
@container (min-width:700px){.edit{max-width:680px;margin:0 auto}.rooms{grid-template-columns:1fr 1fr}.pageb .bar button{flex-basis:max(12.5%,120px)}.page.pageb .bar{padding-left:4px}.grid{display:grid;grid-template-columns:1fr 1fr;gap:0 14px}.hero h1{font-size:52px}.scn{height:200px}}
@container (min-width:1200px){.rooms{grid-template-columns:repeat(3,1fr)}.grid{grid-template-columns:repeat(3,1fr)}}
@media (max-height:520px){.ctl{gap:8px;padding-top:6px}.key{height:46px}.ctl .say{min-height:20px}.hero{padding-bottom:16px}.sec{height:84px;padding-top:4px}.bar button{height:92px}.dial{margin:16px 0}}
`;

// Patch the DOM in place so scroll position, focus and dragging survive state updates.
function morph(a, b) {
  const A = [...a.childNodes], N = [...b.childNodes];
  N.forEach((n, i) => {
    const o = A[i];
    if (!o) return a.appendChild(n);
    if (o.nodeType !== n.nodeType || o.nodeName !== n.nodeName || o.dataset?.k !== n.dataset?.k) return a.replaceChild(n, o);
    if (o.nodeType === 3) { if (o.data !== n.data) o.data = n.data; return; }
    if (o.nodeType !== 1) return;
    const own = o.hasAttribute('data-js'); // style is driven by scroll handlers
    for (const t of [...o.attributes]) if (!n.hasAttribute(t.name) && !(own && t.name === 'style')) o.removeAttribute(t.name);
    for (const t of n.attributes) if (o.getAttribute(t.name) !== t.value) o.setAttribute(t.name, t.value);
    if (o.nodeName === 'INPUT') { const v = n.getAttribute('value') ?? ''; if (o.value !== v) o.value = v; return; }
    const v = o.nodeName === 'SELECT' ? n.value : null;
    if (!o.nodeName.includes('-')) morph(o, n);
    if (v !== null) o.value = v;
  });
  A.slice(N.length).forEach((x) => x.remove());
}

// One subscription per connection, shared by every copy of the page.
const shared = { settings: {}, names: {}, services: [], pages: new Set(), conn: null };
function connect(hass) {
  if (shared.conn === hass.connection || Date.now() < (shared.retry || 0)) return;
  shared.conn = hass.connection;
  hass.connection.subscribeMessage((m) => {
    shared.settings = m.settings; shared.names = m.names; shared.services = m.services || []; shared.ok = true;
    for (const p of shared.pages) p._render();
  }, { type: 'immersive_dashboard/subscribe' }).catch(() => { shared.conn = null; shared.retry = Date.now() + 30000; shared.ok = true; for (const p of shared.pages) p._render(); });
}

// Blurred copy and tiny preview of each photo, made once in the browser and remembered.
// They let the next visit start with the picture already there, and spare phones a live blur.
const KEY = 'immersive-dashboard-photos', pics = new Map();
const toBlobUrl = (d) => { const [h, b] = d.split(','), t = atob(b), a = new Uint8Array(t.length); for (let i = 0; i < t.length; i++) a[i] = t.charCodeAt(i); return URL.createObjectURL(new Blob([a], { type: h.slice(5, -7) })); };
try { for (const [u, v] of Object.entries(JSON.parse(localStorage.getItem(KEY) || '{}'))) pics.set(u, { ...v, url: toBlobUrl(v.soft) }); } catch (e) { /* made again when needed */ }
function blur(d, w, h) { // three box passes come close to a gaussian
  const n = d.length, R = 2, o = new Uint8ClampedArray(n);
  for (let p = 0; p < 3; p++) for (const [a, b, sa, sb] of [[h, w, w * 4, 4], [w, h, 4, w * 4]]) {
    for (let i = 0; i < a; i++) for (let c = 0; c < 3; c++) {
      const at = (j) => d[i * sa + Math.min(b - 1, Math.max(0, j)) * sb + c]; let sum = 0;
      for (let j = -R; j <= R; j++) sum += at(j);
      for (let j = 0; j < b; j++) { o[i * sa + j * sb + c] = sum / (2 * R + 1); sum += at(j + R + 1) - at(j - R); }
    }
    for (let i = 0; i < n; i += 4) { d[i] = o[i]; d[i + 1] = o[i + 1]; d[i + 2] = o[i + 2]; }
  }
}
function digest(img, src) {
  if (pics.has(src) || !img.naturalWidth) return false;
  try {
    const mk = (w, f) => { const c = document.createElement('canvas'); c.width = w; c.height = Math.max(1, Math.round((w * img.naturalHeight) / img.naturalWidth)); const x = c.getContext('2d'); x.drawImage(img, 0, 0, c.width, c.height); if (f) f(x, c); return c; };
    const soft = mk(480, (x, c) => { const d = x.getImageData(0, 0, c.width, c.height); blur(d.data, c.width, c.height); x.putImageData(d, 0, 0); });
    const v = { lq: mk(24).toDataURL('image/jpeg', 0.5), soft: soft.toDataURL('image/jpeg', 0.82) };
    pics.set(src, { ...v, url: toBlobUrl(v.soft) });
    const keep = [...pics].slice(-60).map(([u, p]) => [u, { lq: p.lq, soft: p.soft }]);
    try { localStorage.setItem(KEY, JSON.stringify(Object.fromEntries(keep))); } catch (e) { localStorage.removeItem(KEY); }
    return true;
  } catch (e) { pics.set(src, {}); return false; } // photo from another site: the browser blurs it live instead
}
// Area pictures are stored with a size in the address; this page wants the full photo.
const full = (u) => (u || '').replace(/^(\/api\/image\/serve\/[^/]+)\/\d+x\d+$/, '$1/original');
const FONT = new URL('immersive-dashboard-font.css', import.meta.url).href;

class ImmersiveDashboard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' }).innerHTML = `<style>${CSS}</style><div id="root"></div><div class="toast" role="status"></div><input type="file" accept="image/*" hidden>`;
    this._file = this.shadowRoot.querySelector('input[type=file]'); this._file.addEventListener('change', () => this._picked());
    this._root = this.shadowRoot.getElementById('root');
    this._scroll = {}; this._base = ''; this._ctab = 0; this._open = {};
    this._root.addEventListener('click', (e) => this._click(e));
    this._root.addEventListener('input', (e) => this._input(e));
    this._root.addEventListener('change', (e) => this._change(e));
    this._root.addEventListener('scroll', (e) => this._onScroll(e.target), { capture: true, passive: true });
    this._ready = new Map(); // photos already decoded in this session: shown at once, without a fade
    this._root.addEventListener('load', (e) => this._shown(e.target), true);
    for (const t of ['pointerdown', 'pointermove', 'pointerup', 'pointercancel']) this._root.addEventListener(t, (e) => this._touch(e));
    this._root.addEventListener('contextmenu', (e) => { if (e.target.closest('.pad,.key')) e.preventDefault(); });
    this._root.addEventListener('keydown', (e) => { const d = e.target.classList?.contains('pad') && { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right', Enter: 'select', Backspace: 'menu' }[e.key]; if (d) { e.preventDefault(); this._key1(d); } });
    this._pop = () => this._render();
    this._ro = new ResizeObserver(() => { const p = this._pager(); if (p) { p.scrollLeft = (this._page ?? 1) * p.clientWidth; this._depth(p); } });
  }
  setConfig() { if (this._hass) this._render(); }
  static getStubConfig() { return {}; }
  get _s() { return shared.settings; }
  get _admin() { return !!this._hass.user?.is_admin; }
  getCardSize() { return 12; }
  set hass(h) { this._hass = h; connect(h); if (this.isConnected) this._update(); }
  connectedCallback() {
    shared.pages.add(this);
    if (!document.querySelector('link[data-immersive-dashboard]')) { const l = Object.assign(document.createElement('link'), { rel: 'stylesheet', href: FONT }); l.dataset.immersiveDashboard = ''; document.head.appendChild(l); }
    window.addEventListener('popstate', this._pop); this._ro.observe(this); this._chrome(true); if (this._hass) this._render(); }
  disconnectedCallback() { this._letGo(); shared.pages.delete(this); window.removeEventListener('popstate', this._pop); this._ro.disconnect(); this._chrome(false); }

  // Hide the Home Assistant header on this page only. Add ?edit=1 to the URL to get it back.
  _chrome(on) {
    if (!on) { this._style?.remove(); this._style = null; return; }
    if (new URLSearchParams(location.search).get('edit') === '1') return;
    let n = this;
    while (n && n.localName !== 'hui-root') n = n.parentNode || n.host;
    if (!n?.shadowRoot) return;
    this._style = document.createElement('style');
    this._style.textContent = '.header{display:none!important}#view{padding-top:0!important;margin-top:0!important;min-height:100vh}';
    n.shadowRoot.appendChild(this._style);
  }

  /* ---------- data ---------- */
  _st(id) { return this._hass.states[id]; }
  _areaOf(id) { const e = this._hass.entities?.[id]; return e?.area_id || this._hass.devices?.[e?.device_id]?.area_id || NONE; }
  // Every device that could be on the page, by room. Configuration entities and entities hidden in
  // Home Assistant never are; neither is an unavailable device nobody gave a room to.
  _candidates() {
    const h = this._hass, m = {};
    for (const id of Object.keys(h.states)) {
      const d = kindOf(id), e = h.entities?.[id];
      if (!DOMAINS.includes(d) || e?.hidden || e?.entity_category) continue;
      const a = this._areaOf(id);
      if (a === NONE && h.states[id].state === 'unavailable') continue;
      (m[a] ??= []).push(id);
    }
    const pos = this._pos(this._s.order);
    for (const a in m) m[a].sort((x, y) => pos(x) - pos(y) || this._name(x).localeCompare(this._name(y), undefined, { numeric: true }));
    return m;
  }
  _pos(list) { const at = new Map((list || []).map((x, i) => [x, i])); return (x) => at.get(x) ?? 1e6; }
  _gate(id) { return GATES.includes(this._st(id)?.attributes.device_class); }
  _kind(id) { return kindOf(id) !== 'media_player' ? kindOf(id) : this._hass.entities?.[id]?.platform === 'apple_tv' ? 'appletv' : this._st(id)?.attributes.device_class === 'tv' ? 'tv' : 'audio'; }
  _model() {
    const s = this._s, m = this._candidates(), hide = new Set(s.hidden), shown = s.rooms?.shown || {}, pos = this._pos(s.rooms?.order);
    const ids = [...Object.keys(this._hass.areas || {}), ...(m[NONE] ? [NONE] : [])];
    // Devices of a service are controlled through the service, not one by one.
    const used = new Set(shared.services.flatMap((x) => x.steps.map((d) => d.device)));
    const all = ids.map((id) => {
      const devices = m[id] || [], by = {};
      for (const e of devices) if (!hide.has(e) && !used.has(e)) (by[this._kind(e)] ??= []).push(e);
      const av = [...shared.services.filter((x) => x.room === id && !hide.has(x.entity)), ...['appletv', 'tv'].flatMap((k) => (by[k] || []).map((e) => this._alone(e, k, by[k].length)))];
      return { id, by, av, devices, name: id === NONE ? T.noRoom : this._hass.areas[id].name };
    });
    // Until the user decides, a room is shown when it has something to control.
    const real = all.some((r) => r.id !== NONE && Object.keys(r.by).length + r.av.length);
    for (const r of all) r.shown = shown[r.id] ?? (Object.keys(r.by).length + r.av.length > 0 && (r.id !== NONE || !real));
    this._every = all.map((r, i) => [r, i]).sort(([a, i], [b, j]) => pos(a.id) - pos(b.id) || (a.id === NONE) - (b.id === NONE) || i - j).map(([r]) => r);
    const vis = (id) => !hide.has(id) && !this._hass.entities?.[id]?.hidden, ids2 = Object.keys(this._hass.states);
    this._alarms = ids2.filter((i) => i.startsWith('alarm_control_panel.') && vis(i));
    this._doors = ids2.filter((i) => i.startsWith('binary_sensor.') && DOORS.includes(this._st(i).attributes.device_class) && this._st(i).state !== 'unavailable' && vis(i));
    // Alarm panels often expose their zones as plain sensors of the same device; only open ones are worth listing.
    const panel = new Set(this._alarms.map((i) => this._hass.entities?.[i]?.device_id).filter(Boolean));
    this._zones = ids2.filter((i) => i.startsWith('binary_sensor.') && panel.has(this._hass.entities?.[i]?.device_id) && !this._hass.entities[i].entity_category && !this._st(i).attributes.device_class && vis(i));
    const spos = this._pos(s.scene_order);
    this._scn = ids2.filter((i) => i.startsWith('scene.') && !this._hass.entities?.[i]?.hidden).map((entity) => {
      const a = this._st(entity).attributes, id = a.id || entity, x = s.scenes?.[id] || {};
      return { entity, id, own: !!a.id, name: a.friendly_name || entity, ids: a.entity_id || [], image: x.image, hidden: !!x.hidden };
    }).sort((a, b) => spos(a.id) - spos(b.id) || a.name.localeCompare(b.name));
    return this._every.filter((r) => r.shown);
  }
  // An Apple TV or a television without connections: its controls, without anything else to turn on.
  _alone(id, kind, n) {
    const dev = this._hass.entities?.[id]?.device_id, remote = dev && Object.keys(this._hass.entities).find((e) => e.startsWith('remote.') && this._hass.entities[e].device_id === dev);
    return { key: id, alone: true, entity: null, name: kind === 'tv' && n === 1 ? T.svc.tv[0] : this._name(id), room: this._areaOf(id), source: id, steps: [{ device: id }], icon: kind, remote: remote || null, volume: this._feat(id, 4 | 1024) ? id : null, volume_commands: {} };
  }
  _feat(id, bits) { return !!((this._st(id)?.attributes.supported_features || 0) & bits); }
  _keys(x) {
    const of = (id) => this._hass.entities?.[id]?.platform, r = x.remote && of(x.remote), m = of(x.source);
    return KEYS[r] ? { by: r, keys: KEYS[r] } : KEYCALL[m] ? { by: m, keys: KEYS[m], call: KEYCALL[m] } : null;
  }
  _avKind(x) { return x.icon || (this._hass.entities?.[x.source]?.platform === 'apple_tv' ? 'appletv' : x.steps.some((d) => d.device.startsWith('dev_') || this._st(d.device)?.attributes.device_class === 'tv') ? 'tv' : 'audio'); }
  _avOn(x) { return x.entity ? this._st(x.entity)?.state === 'on' : !OFF.includes(this._st(x.source)?.state ?? 'off'); }
  _avs(k, room) { return (room ? [room] : this._rooms).flatMap((r) => r.av).filter((x) => !k || this._avKind(x) === k); }
  _avOf(id) { return id ? shared.services.find((x) => x.entity === id) : undefined; }
  _devName(id) { return this._s.av?.devices?.[id]?.name || this._name(id); }
  _all(k) { return this._rooms.flatMap((r) => r.by[k] || []); }
  _name(id) { return shared.names[id] || this._st(id)?.attributes.friendly_name || id; }
  _dim(id) { return (this._st(id)?.attributes.supported_color_modes || []).some((x) => x !== 'onoff'); }
  _on(ids) { return ids.filter((i) => this._st(i)?.state === 'on'); }
  _title() { return this._s.title || this._hass.config?.location_name || T.home; }
  _img(room) { return full(room ? this._hass.areas?.[room.id]?.picture : this._s.home_image); }
  // The preview is there on the first frame; the photo is only revealed once fully decoded, never strip by strip.
  // Without a photo, each room gets its own quiet warm gradient.
  _bg(url, soft, seed = '') {
    if (!url) {
      let n = 7; for (const c of seed) n = (n * 31 + c.charCodeAt(0)) % 997;
      const x = 20 + (n % 60), hue = 18 + (n % 5) * 5 + (n % 3 === 0 ? 180 : 0);
      return `<div class="bg" style="background:radial-gradient(90% 60% at ${x}% 18%,hsl(${hue} 32% 46%),transparent 70%),linear-gradient(${150 + (n % 50)}deg,hsl(${hue} 14% 32%),hsl(${hue + 10} 16% 13%))"></div>`;
    }
    const f = pics.get(url) || {}, src = (soft && f.url) || url, ok = src.startsWith('blob:') || this._ready.has(src);
    return `<div class="bg${soft && !f.url ? ' blur' : ''}"${f.lq ? ` style="background-image:url('${f.lq}')"` : ''}><img alt="" draggable="false" data-k="${esc(src)}" class="${ok ? 'on' : ''}" decoding="${ok ? 'sync' : 'async'}" src="${esc(src)}"></div>`;
  }
  async _shown(i) {
    if (i.nodeName !== 'IMG' || i.classList.contains('on')) return;
    const src = i.getAttribute('src');
    try { await i.decode(); } catch (e) { if (!i.naturalWidth) return; }
    if (!this._ready.has(src)) this._ready.set(src, null);
    i.classList.add('fade', 'on');
    if (!src.includes('_proxy/')) setTimeout(() => digest(i, src), 400); // live camera pictures change all the time
    if (!this._pre) { this._pre = true; this._preload(); }
  }
  // Once the first picture is up, fetch the rest quietly, two at a time.
  _preload() {
    const list = [...new Set([this._img(), ...this._rooms.map((r) => this._img(r)), ...this._scn.map((s) => full(s.image))])].filter((u) => u && !this._ready.get(u));
    const next = async () => {
      for (let u; (u = list.shift());) { const i = new Image(); i.src = u; try { await i.decode(); this._ready.set(u, i); digest(i, u); } catch (e) { /* loads on demand */ } }
    };
    next(); next();
  }

  /* ---------- navigation: '', rooms, r/<room>, s/<service>[/<room>] ---------- */
  _route() { return location.hash.startsWith('#/') ? location.hash.slice(2) : ''; }
  _go(p, replace) {
    const url = location.pathname + location.search + (p ? `#/${p}` : '');
    if (replace) history.replaceState(history.state, '', url);
    else history.pushState({ ...(history.state || {}), immersive: 1 }, '', url);
    this._render();
  }
  _close(to) {
    if (Date.now() < (this._busy || 0)) return; // a double tap must not go back twice
    this._busy = Date.now() + 600;
    if (history.state?.immersive) history.back(); else this._go(to, true);
  }
  _leave(path) { history.pushState(null, '', path); window.dispatchEvent(new CustomEvent('location-changed', { detail: { replace: false } })); }
  _pager() { return this._cur?.querySelector('.pager'); }
  _slide(i) { const p = this._pager(); if (p) p.scrollTo({ left: i * p.clientWidth, behavior: this._calm() ? 'auto' : 'smooth' }); }
  _calm() { return matchMedia('(prefers-reduced-motion:reduce)').matches; }

  // Neighbouring pages shrink slightly and darken as they leave, as in the recording.
  _depth(p) {
    const w = p.clientWidth || 1, x = p.scrollLeft / w; this._page = Math.round(x);
    [...p.children].forEach((g, i) => {
      const d = Math.min(1, Math.abs(i - x));
      g.style.transform = d && !this._calm() ? `scale(${1 - 0.09 * d})` : ''; g.style.filter = d ? `brightness(${1 - 0.72 * d})` : '';
    });
  }
  _onScroll(t) {
    if (t.classList?.contains('pager')) this._depth(t);
    else if (t.classList?.contains('bar')) this._indicator(t, true);
  }
  _indicator(b, show) {
    const i = b.nextElementSibling; if (!i || b.scrollWidth <= b.clientWidth + 1) return;
    i.style.width = `${(b.clientWidth / b.scrollWidth) * 100}%`; i.style.left = `${(b.scrollLeft / b.scrollWidth) * 100}%`;
    if (show) { i.style.opacity = 1; clearTimeout(i._t); i._t = setTimeout(() => { i.style.opacity = 0; }, 900); }
  }

  /* ---------- rendering ---------- */
  _update() {
    if (this._drag) return;
    const h = this._hass, l = this._last;
    if (l && l.user === h.user && l.language === h.language && l.entities === h.entities && l.areas === h.areas && l.devices === h.devices && Object.keys(l.states).length === Object.keys(h.states).length && (l.states === h.states || !this._watch?.some((i) => l.states[i] !== h.states[i]))) return;
    this._render();
  }
  _render() {
    if (!this._hass || !shared.ok) return;
    T = (this._s.language || this._hass.locale?.language || this._hass.language || '').startsWith('pt') ? PT : EN;
    this._last = this._hass; this._rooms = this._model();
    this._watch = [...this._rooms.flatMap((r) => Object.values(r.by).flat()), ...this._alarms, ...this._doors, ...this._zones, ...this._scn.map((s) => s.entity), ...this._avs().flatMap((x) => [x.entity, x.source, x.volume])].filter(Boolean);
    const key = this._route(), p = key.split('/').map(decodeURIComponent);
    if (!['s', 'e', 'av'].includes(p[0])) this._base = key;
    const t = document.createElement('template');
    t.innerHTML = this._screen(p).trim();
    const el = t.content.firstElementChild;
    if (this._cur && key === this._key) { morph(this._cur, el); return; }
    const old = this._cur, from = this._key, sc = old?.querySelector('.rooms,.scroll');
    if (sc) this._scroll[from] = sc.scrollTop;
    this._key = key; this._cur = el;
    [...this._root.children].forEach((c) => c !== old && c.remove());
    this._root.appendChild(el);
    const ns = el.querySelector('.rooms,.scroll'); if (ns && !key.startsWith('s/')) ns.scrollTop = this._scroll[key] || 0;
    const pg = this._pager(); if (pg) { this._page = from?.startsWith('e/') ? this._page ?? 1 : 1; pg.scrollLeft = this._page * pg.clientWidth; this._depth(pg); }
    if (old) this._transition(old, el, from || '', key);
  }
  _transition(old, el, from, to) {
    const end = (ms) => setTimeout(() => old.remove(), ms);
    if (this._calm()) return end(0);
    const sheet = (k) => k.startsWith('e/') || k.startsWith('av/') || (k.startsWith('s/') && !k.startsWith('s/climate')), opt = (duration, delay = 0) => ({ duration, delay, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'both' });
    if (from.startsWith('e/') && to.startsWith('e/')) { el.animate([{ opacity: 0 }, { opacity: 1 }], opt(200)); return end(200); }
    if (sheet(to) && !(from.startsWith('av/') && to.startsWith('s/'))) { el.animate([{ transform: 'translateY(100%)' }, { transform: 'none' }], opt(320)); return end(320); }
    if (sheet(from)) { old.style.zIndex = 2; /* raise it: re-inserting nodes would reset their scroll */ old.animate([{ transform: 'none' }, { transform: 'translateY(100%)' }], opt(280)); return end(280); }
    if (to.startsWith('r/') || from.startsWith('r/')) { old.animate([{ opacity: 1 }, { opacity: 0 }], opt(170)); el.animate([{ opacity: 0 }, { opacity: 1 }], opt(230, 150)); return end(390); }
    el.animate([{ opacity: 0 }, { opacity: 1 }], opt(260)); end(260);
  }
  _screen(p) {
    if (p[0] === 'rooms') return this._roomsPage();
    if (p[0] === 'r') { const r = this._rooms.find((x) => x.id === p[1]); if (r) return this._main(r); }
    if (p[0] === 'e' && this._admin) {
      const e = p[1] === 'rooms' ? this._editRooms() : p[1] === 'room' ? this._editRoom(this._every.find((r) => r.id === p[2])) : p[1] === 'scene' && p[2] ? this._editScene(p[2])
        : p[1] === 'av' ? this._editAv() : ['cable', 'dev', 'svc'].includes(p[1]) && p[2] ? this._editForm(p[1], p[2]) : '';
      if (e) return e;
    }
    if (p[0] === 'av') { const x = this._every.flatMap((r) => r.av).find((y) => y.key === p[1]); if (x) return this._controls(x); }
    if (p[0] === 's' && SVC.includes(p[1])) return this._sheet(p[1], this._rooms.find((r) => r.id === p[2]));
    return this._main();
  }
  _main(room) {
    return `<div class="layer"><div class="pager">
      <section class="page" data-js data-k="p0">${this._settings(room)}</section>
      <section class="page pageb" data-js data-k="p1">${this._bg(this._img(room), true, room?.id)}<div class="haze"></div>
        <div class="top"><button class="tx" data-a="slide" data-v="0">${T.settings}</button><button class="tx" data-a="rooms">${T.rooms}</button><button class="tx" data-a="slide" data-v="2">${T.scenes}</button></div>
        <div class="hero"><h1>${esc(room ? room.name : this._title())}</h1></div>${this._rooms.length ? '' : `<div class="empty" style="position:relative">${T.empty}</div>`}${this._secPanel()}${this._bar(room, true)}</section>
      <section class="page" data-js data-k="p2">${this._scenes()}</section></div></div>`;
  }
  _secPanel() {
    const a = this._alarms[0]; if (!a) return '';
    const v = this._st(a).state, n = this._on([...this._doors, ...this._zones]).length, room = this._hass.areas?.[this._areaOf(a)]?.name;
    return `<button class="sec" data-a="go" data-v="s/security"><span class="l">${/^armed|triggered/.test(v) ? IC.security : IC.secoff}${esc(room || this._name(a))}</span><b>${T.alarm[v] || esc(v)}</b><i>${n ? `${n} ${n === 1 ? T.zone : T.zones}` : ''}</i></button>`;
  }
  _services(room) { return SVC.filter((k) => (AV.includes(k) && !room && this._avs(k).length) || (k === 'appletv' || k === 'tv' ? false : k === 'security' ? !room && this._alarms.length + this._doors.length : (room ? room.by[k] || [] : this._all(k)).length)); }
  _temp(ids) { const t = ids.length === 1 ? this._st(ids[0])?.attributes.current_temperature : null; return t != null ? `<span class="deg">${t}<sup>°</sup></span>` : IC.climate; }
  _bar(room, labels) {
    const button = (key, a, v, ic, name, on, say = T.on.toLowerCase()) => `<button data-k="${esc(key)}" data-a="${a}" data-v="${esc(v)}" aria-label="${esc(name)}${on ? ', ' + say : ''}"><span class="ic">${ic}</span>${labels ? `<span class="lb ${on ? 'on' : ''}"><span>${esc(name)}</span></span>` : on ? '<span class="dot"></span>' : ''}</button>`;
    // In a room every service has its icon. On the home screen they are grouped, and a group of one opens directly.
    const items = room ? this._avs(null, room).map((x) => button(x.key, 'play', x.key, IC[this._avKind(x)], x.name, this._avOn(x))) : [];
    items.push(...this._services(room).map((k) => {
      const plays = room || !AV.includes(k) ? [] : this._avs(k);
      if (plays.length === 1 && !(k === 'audio' && this._all(k).length)) return button(k, 'play', plays[0].key, IC[k], T.svc[k][0], this._avOn(plays[0]));
      const ids = k === 'security' ? [] : room ? room.by[k] : this._all(k), on = (k === 'light' && this._on(ids).length > 0) || (k === 'climate' && ids.some((i) => !OFF.includes(this._st(i)?.state ?? 'off'))) || plays.some((x) => this._avOn(x));
      const ic = k === 'climate' ? this._temp(ids) : k === 'security' ? IC.secoff : IC[k];
      return button(k, 'go', `s/${k}${room ? '/' + encodeURIComponent(room.id) : ''}`, ic, T.svc[k][0], on, k === 'light' ? T.litUp : undefined);
    }));
    return `<div class="barw" style="${labels ? 'height:calc(120px + env(safe-area-inset-bottom))' : ''}"><nav class="bar">${items.join('')}</nav><div class="ind" data-js></div></div>`;
  }
  _roomsPage() {
    return `<div class="layer"><div class="rtop"><button class="ib" data-a="home" aria-label="${T.home}">${IC.home}</button></div><div class="rooms">${this._rooms.map((r) => `<section class="room" data-k="${esc(r.id)}">${this._bg(this._img(r), false, r.id)}
      <button class="open" data-a="go" data-v="r/${encodeURIComponent(r.id)}"><span>${esc(r.name)}</span></button>${this._bar(r, false)}</section>`).join('')}</div></div>`;
  }
  _settings(room) {
    const ad = this._admin, li = [...(ad ? [[T.editRooms, 'e/rooms', 'go'], [T.av, 'e/av', 'go']] : []), [T.device, '/profile', 'leave'], ...(ad ? [[T.areas, '/config/areas/dashboard', 'leave'], [T.voice, '/config/voice-assistants/assistants', 'leave'], [T.users, '/config/users', 'leave']] : [])];
    const can = ad && room?.id !== NONE;
    return `${this._bg(this._img(room), true, room?.id)}<div class="haze" style="background:rgba(35,35,37,.62)"></div>
      <div class="top"><span></span><span class="ttl">${T.settings}</span><button class="ib" data-a="slide" data-v="1" aria-label="${T.back}">${IC.next}</button></div>
      <div class="set"><div class="card"><div class="ph">${this._bg(this._img(room), false, room?.id)}<span style="position:relative">${esc(room ? room.name : this._title())}</span>${can ? `<button class="ib camb" data-a="photo" data-v="${room ? 'room:' + esc(room.id) : 'home'}" aria-label="${T.photo}">${IC.cam}</button>` : ''}</div><div class="sw"><button data-a="menu">${T.menu}</button></div></div>
      <div class="sh">${T.settings}</div>${li.map(([n, u, a]) => `<button class="li" data-a="${a}" data-v="${u}">${n}${IC.next}</button>`).join('')}</div>`;
  }
  _lights(ids, on) { this._call('light', on ? 'turn_on' : 'turn_off', { entity_id: ids }); }
  _scenes() {
    const does = (s) => SVC.filter((k) => s.ids.some((i) => (this._avOf(i) ? this._avKind(this._avOf(i)) === k : DOMAINS.includes(kindOf(i)) && this._kind(i) === k))), list = this._scn.filter((s) => !s.hidden || this._admin);
    return `<div class="top"><button class="ib" data-a="slide" data-v="1" aria-label="${T.back}">${IC.back}</button><div class="ttl"><small>Home</small>${T.scenes}</div>${this._admin ? `<button class="ib" data-a="go" data-v="e/scene/new" aria-label="${T.newScene}">${IC.plus}</button>` : '<span></span>'}</div>
      <div class="scroll"><div class="grid">${list.map((s) => `<div class="scn" data-k="${esc(s.id)}" ${s.hidden ? 'style="opacity:.45"' : ''}>${this._bg(full(s.image), true, s.name)}<span class="g">${IC.globe}</span><span class="t">${esc(s.name)}</span><span class="b"><div>${does(s).map((k) => IC[k]).join('')}</div>${s.hidden ? T.hidden : does(s).map((k) => T.svc[k][0]).join(', ')}</span><button class="open" data-a="scene" data-v="${esc(s.entity)}" aria-label="${esc(s.name)}"></button>${this._admin ? `<button class="ib ed" data-a="go" data-v="e/scene/${encodeURIComponent(s.id)}" aria-label="${T.editScene}: ${esc(s.name)}">${IC.edit}</button>` : ''}</div>`).join('') || `<div class="empty">${this._admin ? T.noScenes : T.none}</div>`}</div></div>`;
  }
  _sheet(k, room) {
    // A sheet opened from the home screen keeps the home photo; from a room, that room's photo.
    const b = this._base, baseRoom = b.startsWith('r/') ? this._rooms.find((r) => r.id === decodeURIComponent(b.slice(2))) : b === 'rooms' ? room : null;
    const ids = k === 'security' ? [] : room ? room.by[k] || [] : this._all(k);
    const byRoom = (k === 'light' || k === 'cover') && !room;
    let body, foot = '', right = '<span></span>';
    if (k === 'climate' && ids.length === 1) {
      body = this._climate(ids[0]); right = `<button class="ib" data-a="more" data-v="${ids[0]}" aria-label="${T.details}">${IC.gear}</button>`;
    } else {
      const rows = k === 'security' ? [...this._alarms, ...this._on(this._zones), ...this._doors].map((i) => this._secure(i)) : byRoom ? this._rooms.filter((r) => r.by[k]).map((r) => this._roomRow(k, r))
        : k === 'climate' ? this._rooms.filter((r) => r.by[k] && (!room || r === room)).map((r) => `<div class="rowr"><button class="main" data-a="go1" data-v="s/climate/${encodeURIComponent(r.id)}"><span>${esc(r.name)}</span><span class="dots">•••</span></button></div>`)
          : [...(AV.includes(k) && !room ? this._avs(k).map((x) => this._playRow(x)) : []), ...(k === 'appletv' || k === 'tv' ? [] : ids.map((id) => this[`_${AV.includes(k) ? 'media' : k}`](id)))];
      body = `<div class="scroll"><div class="${byRoom ? '' : 'grid'}">${rows.join('') || `<div class="empty">${T.none}</div>`}</div></div>`;
      if (room && k === 'light') { right = `<button class="tx" data-a="go1" data-v="s/light">${T.seeAll}</button>`; foot = `<div class="foot"><span>${IC.sliders}</span></div>`; }
      if (room && k === 'cover') { right = `<button class="tx" data-a="go1" data-v="s/cover">${T.all}</button>`; foot = `<div class="foot blk"><button class="${this._ctab ? '' : 'on'}" data-a="ctab" data-v="0" aria-label="${T.position}">${IC.sliders}</button><button class="cv ${this._ctab ? 'on' : ''}" data-a="ctab" data-v="1" aria-label="${T.open}, ${T.stop}, ${T.shut}">${IC.cover}</button></div>`; }
    }
    return `<div class="layer sheet">${this._bg(this._img(baseRoom), true, baseRoom?.id)}<div class="haze"></div>
      <div class="top"><button class="ib" data-a="close" aria-label="${T.close}">${IC.down}</button><div class="ttl"><small>${T.svc[k][1]}</small>${esc(room ? room.name : byRoom ? T.rooms : this._title())}</div>${right}</div>${body}${foot}</div>`;
  }
  _roomRow(k, r) {
    const ids = r.by[k], on = this._on(ids).length > 0;
    return `<div class="rowr" data-k="${esc(r.id)}"><button class="main" data-a="go1" data-v="s/${k}/${encodeURIComponent(r.id)}" aria-label="${esc(r.name)}"><span>${esc(r.name)}</span><span class="dots">•••</span></button>${k === 'light'
      ? `<button class="pill" role="switch" aria-checked="${on}" aria-label="${T.lights} ${esc(r.name)}" data-a="room-light" data-v="${esc(r.id)}">${on ? 'ON' : 'OFF'}</button>` : this._shadeBtns(ids, r.name)}</div>`;
  }
  _pill(on, a, id, bad) { return `<button class="pill" role="switch" aria-checked="${on}" aria-label="${esc(this._name(id))}" data-a="${a}" data-v="${id}" ${bad ? 'disabled' : ''}>${on ? 'ON' : 'OFF'}</button>`; }
  _light(id) {
    const s = this._st(id), on = s.state === 'on', dim = this._dim(id), bad = s.state === 'unavailable', n = esc(this._name(id));
    const p = on ? Math.max(1, Math.round((s.attributes.brightness || 0) / 2.55)) : 0;
    if (!dim) return `<div class="load" data-k="${id}"><div class="h"><div><div class="nm">${n}</div>${bad ? `<div class="hint">${T.unavailable}</div>` : ''}</div>${this._pill(on, 'toggle', id, bad)}</div></div>`;
    return `<div class="load dim" data-k="${id}"><div class="h"><div class="nm">${n}</div><div class="hint">${bad ? T.unavailable : ''}</div></div><input type="range" min="0" max="100" value="${p}" style="--p:${p}%" data-a="bri" data-v="${id}" aria-label="${T.bright} ${n}" ${bad ? 'disabled' : ''}></div>`;
  }
  _shadeBtns(ids, name) {
    if (ids.length > 1) ids = ids.filter((i) => !this._gate(i));
    if (!ids.length) return '';
    return `<div class="btns">${[['open_cover', IC.up, T.open], ['stop_cover', IC.stop, T.stop], ['close_cover', IC.dn, T.shut]].map(([s, i, l]) => `<button class="cir" data-a="cover" data-s="${s}" data-v="${esc(ids.join(','))}" aria-label="${l} ${esc(name)}">${i}</button>`).join('')}</div>`;
  }
  _cover(id) {
    const s = this._st(id), n = esc(this._name(id)), p = s.attributes.current_position ?? (s.state === 'open' ? 100 : 0);
    const fixed = !(s.attributes.supported_features & 4); // no position control: only the buttons
    if (this._ctab || fixed) return `<div class="rowr" data-k="b${id}"><span class="main">${n}</span>${this._shadeBtns([id], n)}</div>`;
    return `<div class="shade1" data-k="s${id}"><div class="nm">${n}</div><input type="range" min="0" max="100" value="${p}" style="--p:${p}%" data-a="pos" data-v="${id}" aria-label="${T.position} ${n}" ${s.state === 'unavailable' ? 'disabled' : ''}><div class="ends"><span>${T.shut}</span><span>${T.open}</span></div></div>`;
  }
  _climate(id) {
    const s = this._st(id), a = s.attributes, bad = s.state === 'unavailable', x = bad ? 'disabled' : '', lo = a.min_temp ?? 16, hi = a.max_temp ?? 30;
    const L = 2 * Math.PI * 100 * 0.75, f = a.temperature != null ? Math.min(1, Math.max(0, (a.temperature - lo) / (hi - lo))) : 0;
    const arc = (c, d) => `<circle cx="108.5" cy="108.5" r="100" fill="none" stroke="${c}" stroke-width="7" stroke-dasharray="${d} 999" transform="rotate(135 108.5 108.5)"/>`;
    return `<div class="clim"><div class="now">${T.now} ${a.current_temperature != null ? a.current_temperature + '°' : '--'}</div><div class="dial"><svg viewBox="0 0 217 217">${arc('#e2e2e2', L)}${f ? arc('#ff5e14', L * f) : ''}</svg>${a.temperature != null ? a.temperature + '°' : ''}</div>
      <div class="pm"><button class="cir" data-a="temp" data-s="-1" data-v="${id}" aria-label="${T.less}" ${x}>${IC.minus}</button><button class="cir" data-a="temp" data-s="1" data-v="${id}" aria-label="${T.more}" ${x}>${IC.plus}</button></div>${bad ? '<div class="hint" style="margin-top:18px">' + T.unavailable + '</div>' : ''}</div>
      <div class="foot"><div class="modes">${[...(a.hvac_modes || [])].sort((x, y) => (y === 'off') - (x === 'off')).map((m) => `<button class="${m === s.state ? 'on' : ''}" data-a="mode" data-s="${m}" data-v="${id}" ${x}>${T.modes[m] || m}</button>`).join('')}</div></div>`;
  }
  _media(id) {
    const s = this._st(id), off = OFF.includes(s.state);
    return `<div class="load" data-k="${id}"><div class="h"><button style="flex:1;min-width:0;text-align:left;min-height:70px" data-a="more" data-v="${id}"><div class="nm">${esc(this._name(id))}</div><div class="hint">${esc(s.state === 'unavailable' ? T.unavailable : off ? T.off : s.attributes.media_title || s.attributes.source || T.on)}</div></button>${this._pill(!off, 'media', id)}</div></div>`;
  }
  _playRow(x) {
    const on = this._avOn(x), room = this._every.find((r) => r.id === x.room)?.name;
    return `<div class="load" data-k="${esc(x.key)}"><div class="h"><button style="flex:1;min-width:0;text-align:left;min-height:70px" data-a="play" data-v="${esc(x.key)}"><div class="nm">${esc(room || x.name)}</div><div class="hint">${esc(x.name)}</div></button><button class="pill" role="switch" aria-checked="${on}" aria-label="${T.power}: ${esc(x.name)}" data-a="power" data-s="stay" data-v="${esc(x.key)}">${on ? 'ON' : 'OFF'}</button></div></div>`;
  }
  _controls(x) {
    const room = this._every.find((r) => r.id === x.room), src = this._st(x.source), a = src?.attributes || {}, sw = this._st(x.entity)?.attributes || {}, on = this._avOn(x), wait = sw.status === 'starting';
    const keys = this._keys(x), vol = x.volume && this._st(x.volume)?.attributes, vc = x.volume_commands || {}, lvl = vol?.volume_level;
    const bad = sw.problems?.length ? `${T.noAnswer}: ${sw.problems.join(', ')}` : '', app = a.app_name || a.source || '', what = on ? a.media_title : '';
    const say = wait ? T.starting : bad || (!on ? T.off : what ? '' : app);
    const key = (act, v, body, label, cls = '') => `<button class="key ${cls}" data-a="${act}" data-v="${esc(v)}" data-s="${esc(x.key)}" aria-label="${label}">${body}</button>`;
    const playKey = key('key', 'play', IC.play, T.play), can = (f) => this._feat(x.source, f);
    const transport = [can(16) && key('key', 'prev', IC.prev, T.prev), (can(1) || can(16384)) && playKey, can(32) && key('key', 'next', IC.skip, T.nextTrack)].filter(Boolean).join('');
    const muted = !!vol?.is_volume_muted, canMute = vc.mute || (x.volume && this._feat(x.volume, 8));
    // A slider needs to know the current volume. Outputs that do not report it, such as an infrared TV, get buttons.
    // While the output is off its volume is unknown, but it will be reported once it is on.
    const slide = x.volume && !vc.volume_up && !vc.volume_down && this._feat(x.volume, 4) && (lvl != null || OFF.includes(this._st(x.volume)?.state)), pct = Math.round((lvl ?? 0) * 100);
    const up = vc.volume_up || (x.volume && this._feat(x.volume, 4 | 1024)), down = vc.volume_down || (x.volume && this._feat(x.volume, 4 | 1024));
    const volume = slide ? `<div class="vols" data-k="slide">${canMute ? key('mute', '', muted ? IC.mute : IC.vol, T.mute, muted ? 'on' : '') : IC.vol}<input type="range" min="0" max="100" value="${pct}" style="--p:${pct}%" data-a="level" data-v="${esc(x.volume)}" aria-label="${T.volume}" ${lvl == null ? 'disabled' : ''}><output>${lvl == null ? '--' : pct}</output></div>`
      : up || down ? `<div class="keys" data-k="step">${key('vol', 'down', IC.minus, T.volDown)}${canMute ? key('mute', '', muted ? IC.mute : IC.vol, T.mute, muted ? 'on' : '') : `<span class="key flat">${IC.vol}</span>`}${key('vol', 'up', IC.plus, T.volUp)}</div>` : '';
    return `<div class="layer sheet">${this._bg(this._img(room), true, room?.id)}<div class="haze"></div>
      <div class="top"><button class="ib" data-a="close" aria-label="${T.close}">${IC.down}</button><div class="ttl"><small>${esc(x.name)}</small>${esc(room?.name || '')}</div><button class="ib pw ${on ? 'on' : ''} ${wait ? 'wait' : ''}" role="switch" aria-checked="${on}" data-a="power" data-v="${esc(x.key)}" aria-label="${T.power}">${IC.power}</button></div>
      <div class="ctl"><div class="say ${bad && !wait ? 'warn' : ''}" role="status">${what && !wait && !bad ? `<b>${esc(what)}</b>${esc(app)}` : esc(say)}</div>
      ${keys ? `<div class="pad" data-js data-s="${esc(x.key)}" tabindex="0" role="application" aria-label="${T.padHelp}"><i class="u">${IC.up}</i><i class="d">${IC.dn}</i><i class="l">${IC.back}</i><i class="r">${IC.next}</i><em>${T.padHelp}</em></div>
      <div class="keys">${keys.by === 'apple_tv' ? key('key', 'menu', 'Menu', 'Menu') : key('key', 'menu', IC.back, T.back)}${key('key', 'home', IC.home, T.home)}${playKey}</div>` : `<div class="art">${a.entity_picture ? `<img alt="" src="${esc(a.entity_picture)}">` : IC[this._avKind(x)]}</div>${transport ? `<div class="keys">${transport}</div>` : ''}`}
      ${on && a.device_class === 'tv' && a.source_list?.length && this._feat(x.source, 2048) ? `<div class="chips" aria-label="${T.inputs}">${a.source_list.map((n) => `<button class="${n === a.source ? 'on' : ''}" data-k="${esc(n)}" data-a="source" data-v="${esc(n)}" data-s="${esc(x.source)}">${esc(n)}</button>`).join('')}</div>` : ''}
      ${volume}</div></div>`;
  }
  _avBy(key) { return this._every.flatMap((r) => r.av).find((x) => x.key === key); }
  _press(id) { const d = kindOf(id); this._call(d, d === 'button' || d === 'input_button' ? 'press' : 'turn_on', { entity_id: id }); }
  // One key of the remote. A slow device must not collect a queue of old swipes.
  async _key1(k, key) {
    const x = this._avBy(key || this._cur.querySelector('.pad')?.dataset.s); if (!x || (this._sent || 0) > 3) return;
    const m = this._keys(x), c = m?.keys[k];
    if (k === 'select' || ['up', 'down', 'left', 'right'].includes(k)) this._flash(k);
    this._sent = (this._sent || 0) + 1;
    try {
      if (c && m.call) await this._call(m.by, m.call[0], { entity_id: x.source, [m.call[1]]: c });
      else if (c) await this._call('remote', 'send_command', { entity_id: x.remote, command: c, delay_secs: 0 });
      else if (['play', 'prev', 'next'].includes(k)) await this._call('media_player', { play: 'media_play_pause', prev: 'media_previous_track', next: 'media_next_track' }[k], { entity_id: x.source });
    } finally { this._sent -= 1; }
  }
  _flash(k) { const p = this._cur.querySelector('.pad'); if (!p) return; p.dataset.d = k; p.classList.toggle('hit', k === 'select'); clearTimeout(this._ft); this._ft = setTimeout(() => { delete p.dataset.d; p.classList.remove('hit'); }, 160); }
  _vol(dir, key) {
    const x = this._avBy(key), c = x?.volume_commands?.[`volume_${dir}`]; if (!x) return;
    if (c) this._press(c); else this._call('media_player', `volume_${dir}`, { entity_id: x.volume });
  }
  _letGo() { clearTimeout(this._rep); this._rep = null; this._g = null; }
  _repeat(f, first, then) { clearTimeout(this._rep); const go = () => { f(); this._rep = setTimeout(go, then); }; this._rep = setTimeout(go, first); }
  // Swiping sends one step at a time, more for a longer swipe, and keeps going while the finger rests at the end.
  _touch(e) {
    const g = this._g;
    if (e.type === 'pointerdown') {
      if (e.button) return;
      const v = e.target.closest('[data-a=vol]'), pad = e.target.closest('.pad');
      if (v) { const f = () => this._vol(v.dataset.v, v.dataset.s); this._g = { id: e.pointerId }; f(); this._repeat(f, 450, 200); v.setPointerCapture(e.pointerId); }
      else if (pad && !g) { this._g = { id: e.pointerId, pad, x: e.clientX, y: e.clientY, at: Date.now(), n: 0 }; pad.setPointerCapture(e.pointerId); }
      return;
    }
    if (!g || g.id !== e.pointerId) return;
    if (e.type === 'pointermove') {
      if (!g.pad) return;
      const dx = e.clientX - g.x, dy = e.clientY - g.y;
      if (Math.max(Math.abs(dx), Math.abs(dy)) < (g.n ? 85 : 32)) return;
      const d = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : dy > 0 ? 'down' : 'up', key = g.pad.dataset.s;
      g.x = e.clientX; g.y = e.clientY; g.n += 1; this._key1(d, key); this._repeat(() => this._key1(d, key), 550, 220);
    } else { this._letGo(); if (e.type === 'pointerup' && g.pad && !g.n && Date.now() - g.at < 700) this._key1('select', g.pad.dataset.s); }
  }
  _camera(id) { return `<button class="cam" data-k="${id}" data-a="more" data-v="${id}">${this._bg(this._st(id).attributes.entity_picture || '')}<span>${esc(this._name(id))}</span></button>`; }
  _secure(id) {
    const v = this._st(id).state, t = id.startsWith('alarm') ? T.alarm[v] : { on: T.opened, off: T.closed }[v];
    return `<div class="load" data-k="${id}"><button class="h" style="width:100%;text-align:left" data-a="more" data-v="${id}"><span class="nm">${esc(this._name(id))}</span><span class="hint" style="font-size:13px">${esc(t || v)}</span></button></div>`;
  }

  /* ---------- editors (administrators only) ---------- */
  _frame(title, sub, body, right = '<span></span>', img = this._img(), seed = '') {
    return `<div class="layer sheet">${this._bg(img, true, seed)}<div class="haze" style="background:rgba(35,35,37,.72)"></div>
      <div class="top"><button class="ib" data-a="close" aria-label="${T.close}">${IC.down}</button><div class="ttl"><small>${sub}</small>${esc(title)}</div>${right}</div><div class="scroll"><div class="edit">${body}</div></div></div>`;
  }
  _moves(kind, id) { return [['-1', IC.up, T.upward], ['1', IC.dn, T.downward]].map(([s, i, l]) => `<button class="mv" data-a="${kind}" data-s="${s}" data-v="${esc(id)}" aria-label="${l}">${i}</button>`).join(''); }
  _eye(a, id, on) { return `<button class="mv" role="switch" aria-checked="${on}" aria-label="${T.show}" data-a="${a}" data-v="${esc(id)}">${on ? IC.eye : IC.noeye}</button>`; }
  _editRooms() {
    const row = (r) => `<div class="erow ${r.shown ? '' : 'off'}" data-k="${esc(r.id)}">${r.id === NONE ? `<span class="th">${this._bg('', false, r.id)}</span>` : `<button class="th" data-a="photo" data-v="room:${esc(r.id)}" aria-label="${T.photo}: ${esc(r.name)}">${this._bg(this._img(r), false, r.id)}${IC.cam}</button>`}
      <button class="main" data-a="go" data-v="e/room/${encodeURIComponent(r.id)}"><span class="nm">${esc(r.name)}</span><span class="hint">${r.shown ? [...r.av.map((x) => esc(x.name)), ...SVC.filter((k) => k !== 'appletv' && k !== 'tv' && r.by[k]).map((k) => T.svc[k][0])].join(', ') : T.hidden}</span></button>${this._moves('mv-room', r.id)}${this._eye('eye-room', r.id, r.shown)}</div>`;
    return this._frame(T.editRooms, T.settings, `<button class="efoto" data-a="photo" data-v="home">${this._bg(this._img())}<span>${IC.cam}${this._img() ? T.photo : T.addPhoto}</span></button>
      <label class="fld">${T.homeTitle}<input type="text" maxlength="80" data-e="title" value="${esc(this._draftTitle ?? this._title())}"></label><label class="fld lang">${T.language}<select data-e="language">${[['', T.auto], ['pt', 'Português'], ['en', 'English']].map(([v, n]) => `<option value="${v}" ${v === (this._s.language || '') ? 'selected' : ''}>${n}</option>`).join('')}</select></label><div class="ed-note">${T.roomHint}</div>${this._every.map(row).join('')}`);
  }
  _editRoom(r) {
    if (!r) return '';
    const hide = new Set(this._s.hidden), real = r.id !== NONE;
    return this._frame(r.name, T.rooms, `${real ? `<button class="efoto" data-a="photo" data-v="room:${esc(r.id)}">${this._bg(this._img(r), false, r.id)}<span>${IC.cam}${this._img(r) ? T.photo : T.addPhoto}</span></button><div class="acts">${this._img(r) ? `<button class="act" data-a="no-photo" data-v="${esc(r.id)}">${T.noPhoto}</button>` : ''}<button class="act" data-a="leave" data-v="/config/areas/area/${encodeURIComponent(r.id)}">${T.openHa}</button></div>` : ''}
      <div class="ed-note">${T.devHint}</div>${r.devices.map((id) => `<div class="erow ${hide.has(id) ? 'off' : ''}" style="min-height:66px" data-k="${id}"><button class="main" data-a="more" data-v="${id}"><span class="nm">${esc(this._name(id))}</span><span class="hint">${T.svc[this._kind(id)][0]}${this._st(id).state === 'unavailable' ? ' · ' + T.unavailable : ''}</span></button>${this._moves('mv-dev', id)}${this._eye('eye-dev', id, !hide.has(id))}</div>`).join('') || `<div class="empty">${T.none}</div>`}`, undefined, this._img(r), r.id);
  }

  /* ---------- connections between audio and video devices ---------- */
  _editAv() {
    const av = this._s.av || {}, line = (to, n, h, k) => `<div class="erow" style="min-height:66px" data-k="${esc(k)}"><button class="main" data-a="go" data-v="${esc(to)}"><span class="nm">${esc(n)}</span><span class="hint">${esc(h)}</span></button>${IC.next}</div>`;
    const cables = av.connections || [], used = [...new Set([...Object.keys(av.devices || {}).filter((i) => i.startsWith('dev_')), ...cables.flatMap((c) => [c.from, c.to])])];
    return this._frame(T.av, T.settings, `<div class="ed-note">${T.avHint}</div><div class="sh">${T.cables}</div>${cables.map((c, i) => line(`e/cable/${i}`, `${this._devName(c.from)} → ${this._devName(c.to)}`, c.input || T.noInput, 'c' + i)).join('')}<div class="acts"><button class="act" data-a="go" data-v="e/cable/new">${IC.plus}${T.newCable}</button></div>
      <div class="sh t">${T.services}</div>${shared.services.map((x) => line(`e/svc/${encodeURIComponent(x.key)}`, x.name, x.room === NONE ? T.noRoomAv : `${this._every.find((r) => r.id === x.room)?.name || ''} · ${x.steps.map((d) => this._devName(d.device)).join(' → ')}`, x.key)).join('') || `<div class="ed-note">${T.noServices}</div>`}
      <div class="sh t">${T.devices}</div>${used.map((i) => line(`e/dev/${i}`, this._devName(i), this._hass.areas?.[i.startsWith('dev_') ? av.devices[i].room : this._areaOf(i)]?.name || T.noRoom, i)).join('')}<div class="acts"><button class="act" data-a="go" data-v="e/dev/new">${IC.plus}${T.newDevice}</button></div><div style="height:40px"></div>`);
  }
  _loadForm(kind, id) {
    const av = this._s.av || {}, x = { kind, id, d: {} };
    if (kind === 'cable') x.d = id === 'new' ? { from: '', to: '', input: '' } : { ...av.connections?.[+id] };
    else if (kind === 'dev') x.d = structuredClone(av.devices?.[id] || {});
    else x.d = { ...av.services?.[id] };
    this._sure = false; this._x = x;
  }
  _editForm(kind, id) {
    const av = this._s.av || {}, h = this._hass, dev = kind === 'dev' && (id === 'new' || id.startsWith('dev_')), svc = kind === 'svc' && shared.services.find((s) => s.key === id);
    if (!((kind === 'cable' && (id === 'new' || av.connections?.[+id])) || (kind === 'dev' && (id === 'new' || av.devices?.[id] || h.states[id])) || svc)) return '';
    if (this._x?.kind !== kind || this._x.id !== id) this._loadForm(kind, id);
    const d = this._x.d, val = (f) => f.split(':').reduce((o, k) => o?.[k], d) ?? '';
    const txt = (f, l, more = '') => `<label class="fld">${l}<input type="text" maxlength="80" data-e="x" data-v="${f}" value="${esc(val(f))}">${more}</label>`;
    const sel = (f, l, opts, empty) => { const v = val(f), list = !v || opts.some(([o]) => o === v) ? opts : [[v, this._devName(v)], ...opts]; return `<label class="fld">${l}<select data-e="x" data-v="${f}">${[['', empty], ...list].map(([o, n]) => `<option value="${esc(o)}" ${o === v ? 'selected' : ''}>${esc(n)}</option>`).join('')}</select></label>`; };
    const sorted = (l) => l.sort((a, b) => a[1].localeCompare(b[1], undefined, { numeric: true })), ok = (i) => h.states[i].state !== 'unavailable' && !h.entities?.[i]?.hidden && !h.entities?.[i]?.entity_category;
    const cmds = kind === 'cable' ? [] : (this._cmds = sorted(Object.keys(h.states).filter((i) => COMMANDS.includes(kindOf(i)) && ok(i)).map((i) => [i, this._st(i).attributes.friendly_name || i])));
    const cmd = (f, l, empty = T.nothing) => sel(f, l, cmds, empty);
    let title, body;
    if (kind === 'cable') {
      const all = sorted([...Object.entries(av.devices || {}).filter(([i]) => i.startsWith('dev_')).map(([i, x]) => [i, x.name || i]), ...Object.keys(h.states).filter((i) => i.startsWith('media_player.') && ok(i)).map((i) => [i, [this._name(i), h.areas?.[this._areaOf(i)]?.name].filter(Boolean).join(' · ')])]);
      const list = d.to?.startsWith('dev_') ? (av.devices?.[d.to]?.inputs || []).map((x) => x.name) : this._st(d.to)?.attributes.source_list;
      title = id === 'new' ? T.newCable : T.cable;
      body = sel('from', T.from, all, T.choose) + sel('to', T.to, all, T.choose) + (!d.to ? '' : list?.length ? sel('input', T.input, list.map((x) => [x, x]), T.noInput) : txt('input', T.input, `<small>${T.inputHint}</small>`));
    } else if (kind === 'dev') {
      title = id === 'new' ? T.newDevice : this._devName(id);
      const inputs = d.inputs || [];
      body = `<div class="ed-note">${dev ? T.irHint : T.devHintAv}</div>` + (dev ? txt('name', T.name) + sel('room', T.room, Object.values(h.areas || {}).map((a) => [a.area_id, a.name]), T.choose) : '')
        + cmd('on', T.cmdOn) + cmd('off', T.cmdOff) + (dev ? `<div class="sh t">${T.inputs}</div>${inputs.map((x, i) => `<div class="two" data-k="in${i}">${txt(`inputs:${i}:name`, T.name)}${cmd(`inputs:${i}:run`, T.command, T.choose)}<button class="mv" data-a="x-del" data-v="${i}" aria-label="${T.remove}">${IC.minus}</button></div>`).join('')}<div class="acts"><button class="act" data-a="x-add">${IC.plus}${T.addInput}</button></div>` : '')
        + `<div class="sh t">${T.volume}</div>` + cmd('volume_up', T.volUp) + cmd('volume_down', T.volDown) + cmd('mute', T.mute)
        + `<div class="sh t"></div><label class="fld">${T.wait}<input type="number" inputmode="decimal" min="0" max="120" placeholder="${dev ? 8 : 1}" data-e="x" data-v="wait" value="${esc(val('wait'))}"></label><div class="acts line"><span>${T.keepOn}</span><button class="pill" role="switch" aria-checked="${!!d.keep_on}" aria-label="${T.keepOn}" data-a="x-keep">${d.keep_on ? 'ON' : 'OFF'}</button></div>`;
    } else {
      title = svc.name;
      body = `<div class="ed-note">${esc(svc.steps.map((x) => this._devName(x.device) + (x.input ? ` (${x.input})` : '')).join(' → '))}</div>` + txt('name', T.name) + sel('icon', T.icon, AV.map((k) => [k, T.svc[k][0]]), T.auto) + sel('volume', T.volume, svc.steps.map((x) => [x.device, this._devName(x.device)]), T.auto) + cmd('run_on', T.runOn) + cmd('run_off', T.runOff);
    }
    const del = kind === 'svc' || id === 'new' || (kind === 'dev' && !dev) ? '' : `<div class="acts" style="padding-top:26px"><button class="act warn" data-a="x-remove">${this._sure ? T.confirm : T.remove}</button></div>`;
    return this._frame(title, T.av, `${body}${del}<div style="height:40px"></div>`, `<button class="tx" data-a="x-save">${T.save}</button>`);
  }
  _setForm(f, v) { const path = f.split(':'), last = path.pop(), o = path.reduce((x, k) => x[k], this._x.d); o[last] = v; if (f === 'to') o.input = ''; }
  async _saveForm(remove) {
    const { kind, id, d } = this._x, av = structuredClone(this._s.av || {}), clean = (o) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== '' && v != null && v !== false));
    av.connections ??= []; av.devices ??= {}; av.services ??= {};
    if (kind === 'cable') {
      if (!remove && (!d.from || !d.to || d.from === d.to)) { this._toast(T.needEnds); return; }
      av.connections.splice(id === 'new' ? av.connections.length : +id, 1, ...(remove ? [] : [clean(d)]));
    } else if (kind === 'dev') {
      const x = clean({ ...d, name: d.name?.trim(), wait: d.wait === '' || d.wait == null ? null : Math.min(120, Math.max(0, +d.wait || 0)), inputs: (d.inputs || []).filter((i) => i.name?.trim() && i.run).map((i) => ({ name: i.name.trim(), run: i.run })) });
      if (!x.inputs.length) delete x.inputs;
      if ((id === 'new' || id.startsWith('dev_')) && !remove && (!x.name || !x.room)) { this._toast(T.needRoom); return; }
      if (remove) { delete av.devices[id]; av.connections = av.connections.filter((c) => c.from !== id && c.to !== id); }
      else av.devices[id === 'new' ? `dev_${Date.now().toString(36)}` : id] = x;
    } else av.services[id] = clean({ ...d, name: d.name?.trim() });
    if (await this._save({ av })) { this._x = null; this._sure = false; this._close('e/av'); }
  }

  // The draft holds one entry per chosen device: { on, bri } | { pos } | { mode, temp }, plus `raw`, what the
  // scene already had for it, so that details this page does not show (colour, for example) survive an edit.
  _capture(id) {
    const s = this._st(id), a = s?.attributes || {}, d = kindOf(id);
    if (d === 'light') {
      const raw = {}; if (s.state === 'on' && COLOR[a.color_mode]) { raw.color_mode = a.color_mode; for (const k of COLOR[a.color_mode]) if (a[k] != null) raw[k] = a[k]; }
      return { on: s.state === 'on', bri: s.state === 'on' && a.brightness ? Math.max(1, Math.round(a.brightness / 2.55)) : 100, raw };
    }
    if (d === 'cover') return { pos: a.current_position ?? (s.state === 'closed' ? 0 : 100), raw: {} };
    if (d === 'climate') return { mode: s.state === 'unavailable' ? 'off' : s.state, temp: a.temperature ?? null, raw: a.temperature == null && a.target_temp_low != null ? { target_temp_low: a.target_temp_low, target_temp_high: a.target_temp_high } : {} };
    return { on: !OFF.includes(s.state), raw: {} };
  }
  _fromConfig(id, c) {
    const v = typeof c === 'object' && c ? { ...c } : { state: String(c === true ? 'on' : c === false ? 'off' : c) }, d = kindOf(id);
    // No brightness in the scene means the light comes back at its last level (bri: null).
    if (d === 'light') return { on: v.state === 'on', bri: v.brightness ? Math.max(1, Math.round(v.brightness / 2.55)) : v.state === 'on' ? null : 100, raw: v };
    if (d === 'cover') return { pos: v.current_position ?? (v.state === 'closed' ? 0 : 100), raw: v };
    if (d === 'climate') return { mode: v.state, temp: v.temperature ?? null, raw: v };
    return { on: !OFF.includes(v.state), raw: v };
  }
  _toConfig(id, x) {
    const d = kindOf(id), raw = { ...x.raw };
    if (d === 'light') { if (!x.on) return { state: 'off' }; delete raw.brightness; return { ...raw, state: 'on', ...(x.bri != null && (this._dim(id) || x.raw.brightness) ? { brightness: Math.round(x.bri * 2.55) } : {}) }; }
    if (d === 'cover') { const can = (this._st(id)?.attributes.supported_features ?? 4) & 4; delete raw.current_position; return { ...raw, state: x.pos > 0 ? 'open' : 'closed', ...(can ? { current_position: x.pos } : {}) }; }
    if (d === 'climate') { delete raw.temperature; return { ...raw, state: x.mode, ...(x.mode === 'off' || x.temp == null ? {} : { temperature: x.temp }) }; }
    return x.on ? { ...raw, state: OFF.includes(raw.state) || !raw.state ? 'on' : raw.state } : { state: 'off' };
  }
  _entities(d) { return { ...d.other, ...Object.fromEntries(Object.entries(d.ents).map(([i, x]) => [i, this._toConfig(i, x)])) }; }
  _load(id) {
    const s = this._scn.find((x) => x.id === id);
    this._d = { key: id, name: '', image: s?.image ?? null, hidden: !!s?.hidden, ents: {}, other: {}, conf: {}, own: id === 'new' || !!s?.own, wait: false };
    this._open = {}; this._sure = false;
    const d = this._d; if (id === 'new' || !s) return;
    d.name = s.name; if (!s.own) return;
    d.wait = true;
    this._hass.callApi('GET', 'config/scene/config/' + encodeURIComponent(id)).then((c) => {
      d.conf = c; d.name = c.name;
      for (const [i, v] of Object.entries(c.entities || {})) { if ((['light', 'cover', 'climate', 'media_player'].includes(kindOf(i)) || this._avOf(i)) && this._st(i)) d.ents[i] = this._fromConfig(i, v); else d.other[i] = v; }
    }).catch(() => { d.own = false; }).finally(() => { d.wait = false; if (this._d === d) this._render(); });
  }
  _editScene(id) {
    if (id !== 'new' && !this._scn.some((s) => s.id === id)) return '';
    if (this._d?.key !== id) this._load(id);
    const d = this._d, img = full(d.image);
    const rooms = this._every.map((r) => ({ ...r, list: [...r.av.map((x) => x.entity).filter((i) => i && this._st(i)), ...r.devices].filter((i) => kindOf(i) !== 'camera' && (d.ents[i] || (r.shown && (this._avOf(i) || Object.values(r.by).flat().includes(i))))) })).filter((r) => r.list.length);
    const body = d.wait ? `<div class="empty">${T.loading}</div>` : `<button class="efoto" data-a="photo" data-v="scene">${this._bg(img, false, d.name)}<span>${IC.cam}${img ? T.photo : T.addPhoto}</span></button>
      ${d.own ? `<label class="fld">${T.sceneName}<input type="text" maxlength="80" data-e="name" value="${esc(d.name)}"></label>` : `<div class="ed-note">${T.fixed}</div>`}
      <div class="acts">${d.own ? `<button class="act" data-a="capture">${T.capture}</button><button class="act" data-a="test">${T.test}</button>` : ''}</div>${id === 'new' ? '' : `<div class="acts line"><span>${T.position}</span>${this._moves('mv-scene', id)}${this._eye('eye-scene', id, !d.hidden)}</div>`}
      ${d.own ? `<div class="ed-note">${T.pick}</div>${rooms.map((r) => this._pickRoom(r, d)).join('')}${id === 'new' ? '' : `<div class="acts" style="padding-top:26px"><button class="act warn" data-a="del-scene">${this._sure ? T.confirm : T.remove}</button></div>`}` : ''}<div style="height:40px"></div>`;
    return this._frame(id === 'new' ? T.newScene : d.name, T.scenes, body, d.wait ? undefined : `<button class="tx" data-a="save-scene">${T.save}</button>`, img, d.name);
  }
  _pickRoom(r, d) {
    const n = r.list.filter((i) => d.ents[i]).length, open = this._open[r.id];
    return `<section data-k="p-${esc(r.id)}"><button class="grp" data-a="fold" data-v="${esc(r.id)}" aria-expanded="${!!open}"><span>${esc(r.name)}</span><i>${n ? `${n} ${T.of} ${r.list.length}` : ''}${open ? IC.up : IC.dn}</i></button>${open ? r.list.map((i) => this._pick(i, d.ents[i])).join('') : ''}</section>`;
  }
  _pick(id, x) {
    const d = kindOf(id), n = esc(this._name(id)), a = this._st(id)?.attributes || {};
    const slider = (k, v, l) => `<input type="range" min="0" max="100" value="${v}" style="--p:${v}%" data-e="${k}" data-v="${id}" aria-label="${l} ${n}">`;
    let ctl = '', under = '';
    if (x && d === 'light' && this._dim(id)) { const v = x.on ? x.bri ?? 100 : 0; under = slider('bri', v, T.bright); ctl = `<span class="val">${x.on && x.bri == null ? T.last : v + '%'}</span>`; }
    else if (x && d === 'cover' && (a.supported_features ?? 4) & 4) { under = slider('pos', x.pos, T.position); ctl = `<span class="val">${x.pos}%</span>`; }
    else if (x && d === 'cover') ctl = `<button class="pill" style="width:74px" data-a="p-cover" data-v="${id}">${x.pos ? T.opened : T.closed}</button>`;
    else if (x && d === 'climate') under = `<div class="cl">${x.mode === 'off' || x.temp == null ? '' : `<button class="cir" data-a="p-temp" data-s="-1" data-v="${id}" aria-label="${T.less}">${IC.minus}</button><span class="val" style="min-width:26px;text-align:center">${x.temp}°</span><button class="cir" data-a="p-temp" data-s="1" data-v="${id}" aria-label="${T.more}">${IC.plus}</button>`}<select data-e="mode" data-v="${id}" aria-label="${n}">${[...new Set([...(a.hvac_modes || []), x.mode])].map((m) => `<option value="${m}" ${m === x.mode ? 'selected' : ''}>${T.modes[m] || m}</option>`).join('')}</select></div>`;
    else if (x) ctl = `<button class="pill" role="switch" aria-checked="${x.on}" aria-label="${n}" data-a="p-on" data-v="${id}">${x.on ? 'ON' : 'OFF'}</button>`;
    return `<div class="pick ${under ? 'dim' : ''}" data-k="${id}${under ? 's' : ''}"><button class="tick" role="checkbox" aria-checked="${!!x}" aria-label="${T.include} ${n}" data-a="p-use" data-v="${id}"><b>${IC.check}</b></button><div class="bd"><div class="nm">${n}</div>${under}</div>${ctl}</div>`;
  }

  async _save(patch, quiet) {
    try { await this._hass.callWS({ type: 'immersive_dashboard/update', settings: patch }); if (!quiet) this._toast(T.saved); return true; } catch (e) { this._toast(T.saveFail); return false; }
  }
  _shift(list, id, by) { const l = [...list], i = l.indexOf(id), j = i + by; if (i < 0 || j < 0 || j >= l.length) return null; [l[i], l[j]] = [l[j], l[i]]; return l; }
  _sceneMeta(id, x) { return { ...this._s.scenes, [id]: { ...this._s.scenes?.[id], ...x } }; }
  async _editClick(a, v, s, b) {
    const d = this._d, rooms = this._s.rooms || {};
    if (a === 'x-save') this._saveForm();
    else if (a === 'x-add') { (this._x.d.inputs ??= []).push({ name: '', run: '' }); this._render(); }
    else if (a === 'x-del') { this._x.d.inputs.splice(+v, 1); this._render(); }
    else if (a === 'x-keep') { this._x.d.keep_on = !this._x.d.keep_on; this._render(); }
    else if (a === 'x-remove') { if (this._sure) this._saveForm(true); else { this._sure = true; this._render(); setTimeout(() => { if (this._sure) { this._sure = false; this._render(); } }, 3000); } }
    else if (a === 'photo') { this._target = v; this._file.value = ''; this._file.click(); }
    else if (a === 'no-photo') { try { await this._hass.callWS({ type: 'config/area_registry/update', area_id: v, picture: null }); } catch (e) { this._toast(T.saveFail); } }
    else if (a === 'mv-room') { const l = this._shift(this._every.map((r) => r.id), v, +s); if (l) this._save({ rooms: { ...rooms, order: l } }, true); }
    else if (a === 'eye-room') { const r = this._every.find((x) => x.id === v); this._save({ rooms: { ...rooms, shown: { ...rooms.shown, [v]: !r.shown } } }, true); }
    else if (a === 'mv-dev') {
      const l = this._shift(this._every.find((r) => r.devices.includes(v)).devices, v, +s); if (!l) return;
      const mine = new Set(l); this._save({ order: [...(this._s.order || []).filter((x) => !mine.has(x)), ...l] }, true);
    } else if (a === 'eye-dev') { const h = new Set(this._s.hidden); h.delete(v) || h.add(v); this._save({ hidden: [...h] }, true); }
    else if (a === 'mv-scene') { const l = this._shift(this._scn.map((x) => x.id), v, +s); if (l && (await this._save({ scene_order: l }, true))) this._toast(`${l.indexOf(v) + 1} ${T.of} ${l.length}`); }
    else if (a === 'eye-scene') { d.hidden = !d.hidden; this._render(); this._save({ scenes: this._sceneMeta(v, { hidden: d.hidden }) }, true); }
    else if (a === 'fold') { this._open[v] = !this._open[v]; this._render(); }
    else if (a === 'p-use') { if (d.ents[v]) delete d.ents[v]; else d.ents[v] = this._capture(v); this._render(); }
    else if (a === 'p-on') { d.ents[v].on = !d.ents[v].on; this._render(); }
    else if (a === 'p-cover') { d.ents[v].pos = d.ents[v].pos ? 0 : 100; this._render(); }
    else if (a === 'p-temp') { const t = this._st(v)?.attributes || {}, x = d.ents[v]; x.temp = Math.min(t.max_temp ?? 30, Math.max(t.min_temp ?? 16, x.temp + s * (t.target_temp_step || 1))); this._render(); }
    else if (a === 'capture') {
      // With devices already ticked, refresh those; otherwise take everything on the page.
      const have = Object.keys(d.ents), ids = have.length ? have : this._rooms.flatMap((r) => r.devices.filter((i) => ['light', 'cover', 'climate'].includes(kindOf(i)) && !this._gate(i) && Object.values(r.by).flat().includes(i)));
      for (const i of ids) if (this._st(i) && this._st(i).state !== 'unavailable') d.ents[i] = this._capture(i);
      this._render(); this._toast(T.captured);
    } else if (a === 'test') { if (Object.keys(d.ents).length) this._call('scene', 'apply', { entities: this._entities(d) }); else this._toast(T.needDev); }
    else if (a === 'save-scene') this._saveScene(d);
    else if (a === 'del-scene') {
      if (!this._sure) { this._sure = true; this._render(); setTimeout(() => { if (this._sure) { this._sure = false; this._render(); } }, 3000); return; }
      this._sure = false;
      try { await this._hass.callApi('DELETE', 'config/scene/config/' + encodeURIComponent(d.key)); } catch (e) { this._toast(T.saveFail); return; }
      const { [d.key]: _, ...rest } = this._s.scenes || {}; await this._save({ scenes: rest, scene_order: (this._s.scene_order || []).filter((x) => x !== d.key) }, true);
      this._d = null; this._close(this._base); this._toast(T.deleted);
    }
  }
  async _saveScene(d) {
    if (d.busy) return;
    const id = d.key === 'new' ? String(Date.now()) : d.key;
    if (d.own) {
      const entities = this._entities(d); d.name = d.name.trim();
      if (!d.name) { this._toast(T.needName); return; }
      if (!Object.keys(entities).length) { this._toast(T.needDev); return; }
      const old = d.conf.metadata || {}, metadata = Object.fromEntries(Object.keys(entities).map((i) => [i, old[i] || { entity_only: true }]));
      const { id: _, ...conf } = d.conf; d.busy = true;
      try { await this._hass.callApi('POST', 'config/scene/config/' + encodeURIComponent(id), { ...conf, name: d.name, entities, metadata }); } catch (e) { d.busy = false; this._toast(T.saveFail); return; }
    }
    const ok = await this._save({ scenes: this._sceneMeta(id, { image: d.image, hidden: d.hidden }), ...(d.key === 'new' ? { scene_order: [...this._scn.map((x) => x.id), id] } : {}) });
    d.busy = false; if (ok) { this._d = null; this._close(this._base); }
  }
  _editInput(i) {
    const x = this._d?.ents[i.dataset.v];
    if (i.dataset.e === 'x') this._setForm(i.dataset.v, i.value);
    else if (i.dataset.e === 'name') this._d.name = i.value;
    else if (i.dataset.e === 'title') this._draftTitle = i.value;
    else if (x && i.type === 'range') {
      const n = +i.value; if (i.dataset.e === 'pos') x.pos = n; else { x.on = n > 0; if (n) x.bri = n; else x.bri ??= 100; }
      i.style.setProperty('--p', n + '%'); i.closest('.pick').querySelector('.val').textContent = n + '%';
    }
  }
  async _editChange(i) {
    if (i.dataset.e === 'x') { if (i.nodeName === 'SELECT') this._render(); return; }
    if (i.dataset.e === 'mode') {
      const x = this._d.ents[i.dataset.v]; x.mode = i.value;
      if (x.temp == null && !x.raw.target_temp_low) x.temp = this._st(i.dataset.v)?.attributes.temperature ?? 23;
      this._render();
    }
    else if (i.dataset.e === 'language') this._save({ language: i.value || null });
    else if (i.dataset.e === 'title') { await this._save({ title: i.value.trim() || null }); this._draftTitle = undefined; this._render(); }
  }

  // Photos are shrunk in the browser first: phone pictures are far bigger than a screen, and this also drops their GPS data.
  async _picked() {
    const f = this._file.files[0], to = this._target; if (!f) return;
    this._toast(T.uploading);
    let url;
    try {
      const src = URL.createObjectURL(f), i = new Image(); i.src = src; await i.decode();
      const k = Math.min(1, 1600 / Math.max(i.naturalWidth, i.naturalHeight)), c = document.createElement('canvas'); c.width = Math.round(i.naturalWidth * k); c.height = Math.round(i.naturalHeight * k);
      c.getContext('2d').drawImage(i, 0, 0, c.width, c.height); URL.revokeObjectURL(src);
      const body = new FormData(); body.append('file', await new Promise((ok) => c.toBlob(ok, 'image/jpeg', 0.84)), 'photo.jpg');
      const r = await this._hass.fetchWithAuth('/api/image/upload', { method: 'POST', body }); if (!r.ok) throw new Error(r.status);
      url = `/api/image/serve/${(await r.json()).id}/512x512`;
    } catch (e) { this._toast(T.photoFail); return; }
    if (to === 'home') this._save({ home_image: url });
    else if (to === 'scene') { this._d.image = url; this._render(); }
    else { try { await this._hass.callWS({ type: 'config/area_registry/update', area_id: to.slice(5), picture: url }); this._toast(T.saved); } catch (e) { this._toast(T.saveFail); } }
  }

  /* ---------- actions ---------- */
  _toast(m) { const t = this.shadowRoot.querySelector('.toast'); t.textContent = m; t.classList.add('show'); clearTimeout(this._tt); this._tt = setTimeout(() => t.classList.remove('show'), 2000); }
  async _call(d, s, data) { try { await this._hass.callService(d, s, data); } catch (e) { this._toast(T.failed); } }
  _fire(n, detail) { this.dispatchEvent(new CustomEvent(n, { bubbles: true, composed: true, detail })); }
  _power(x, stay) {
    if (!x) return;
    const on = this._avOn(x);
    this._call(x.entity ? 'switch' : 'media_player', on ? 'turn_off' : 'turn_on', { entity_id: x.entity || x.source });
    if (on && !stay) { this._toast(T.turningOff); this._close(this._base); }
  }
  _click(e) {
    const b = e.target.closest('[data-a]'); if (!b || b.nodeName === 'INPUT') return;
    const { a, v, s } = b.dataset;
    if (a === 'go') this._go(v);
    else if (a === 'go1') this._go(v, true); // stay in the same sheet: closing returns to where it was opened
    else if (a === 'close') this._close(this._base);
    else if (a === 'play') { const x = this._avBy(v); if (!x) return; if (x.entity) this._call('switch', 'turn_on', { entity_id: x.entity }); else if (['off', 'standby'].includes(this._st(x.source)?.state) && this._feat(x.source, 128)) this._call('media_player', 'turn_on', { entity_id: x.source }); this._go('av/' + encodeURIComponent(v)); }
    else if (a === 'source') this._call('media_player', 'select_source', { entity_id: s, source: v });
    else if (a === 'power') this._power(this._avBy(v), s === 'stay');
    else if (a === 'key') this._key1(v, s);
    else if (a === 'vol') { if (!e.detail) this._vol(v, s); } // pointers are handled as they go down
    else if (a === 'mute') { const x = this._avBy(s), c = x.volume_commands.mute; if (c) this._press(c); else this._call('media_player', 'volume_mute', { entity_id: x.volume, is_volume_muted: !this._st(x.volume)?.attributes.is_volume_muted }); }
    else if (a === 'rooms') this._go('rooms', this._route().startsWith('r/'));
    else if (a === 'home') this._go('', true);
    else if (a === 'slide') this._slide(+v);
    else if (a === 'leave') this._leave(v);
    else if (a === 'menu') this._fire('hass-toggle-menu');
    else if (a === 'more') this._fire('hass-more-info', { entityId: v });
    else if (a === 'ctab') { this._ctab = +v; this._render(); }
    else if (a === 'toggle') this._lights([v], this._st(v).state !== 'on');
    else if (a === 'room-light') { const ids = this._rooms.find((r) => r.id === v).by.light; this._lights(ids, !this._on(ids).length); }
    else if (a === 'cover') this._call('cover', s, { entity_id: v.split(',') });
    else if (a === 'media') this._call('media_player', OFF.includes(this._st(v).state) ? 'turn_on' : 'turn_off', { entity_id: v });
    else if (a === 'mode') this._call('climate', 'set_hvac_mode', { entity_id: v, hvac_mode: s });
    else if (a === 'temp') { const t = this._st(v).attributes, n = (t.temperature ?? 23) + s * (t.target_temp_step || 1); this._call('climate', 'set_temperature', { entity_id: v, temperature: Math.min(t.max_temp ?? 30, Math.max(t.min_temp ?? 16, n)) }); }
    else if (a === 'scene') {
      const s = this._scn.find((x) => x.entity === v), n = s.ids.filter((i) => (this._st(i)?.state ?? 'unavailable') === 'unavailable').length;
      this._call('scene', 'turn_on', { entity_id: v });
      this._toast(s.name + (n ? ` · ${n} ${n > 1 ? T.offlines : T.offline}` : ''));
    } else this._editClick(a, v, s, b);
  }
  _input(e) {
    if (e.target.dataset.e) { this._editInput(e.target); return; }
    if (!e.target.dataset.a) return; this._drag = true; e.target.style.setProperty('--p', e.target.value + '%'); if (e.target.dataset.a === 'level') e.target.nextElementSibling.textContent = e.target.value; }
  async _change(e) {
    const i = e.target, n = +i.value, id = i.dataset.v;
    if (i.dataset.e) { this._editChange(i); return; }
    if (i.dataset.a === 'bri') await this._call('light', n ? 'turn_on' : 'turn_off', n ? { entity_id: id, brightness_pct: n } : { entity_id: id });
    else if (i.dataset.a === 'pos') await this._call('cover', 'set_cover_position', { entity_id: id, position: n });
    else if (i.dataset.a === 'level') await this._call('media_player', 'volume_set', { entity_id: id, volume_level: n / 100 });
    clearTimeout(this._dt); this._dt = setTimeout(() => { this._drag = false; this._update(); }, 600);
  }
}
customElements.get('immersive-dashboard') || customElements.define('immersive-dashboard', ImmersiveDashboard);
customElements.get('immersive-dashboard-panel') || customElements.define('immersive-dashboard-panel', class extends ImmersiveDashboard {});
(window.customCards ??= []).some((c) => c.type === 'immersive-dashboard') || window.customCards.push({ type: 'immersive-dashboard', name: 'Immersive Dashboard', description: 'Full-screen home control page built from your areas.' });
