# Immersive Dashboard

*[Português](#português) · [English](#english)*

## Português

Uma página de controle da casa em tela cheia para o Home Assistant, feita para celular, tablet e painel de parede. Ela se monta sozinha a partir das **áreas** e dos **dispositivos** que você já tem. Não é preciso escrever YAML.

- **Início:** uma barra de serviços (luzes, cortinas, clima, áudio, câmeras, segurança), só com o que existe na casa.
- **Ambientes:** cada área com sua foto e seus próprios serviços.
- **Cenas:** crie, edite, teste e apague cenas na própria página. São cenas normais do Home Assistant, então também funcionam em automações e nos assistentes de voz.
- **Fotos:** toque na câmera para trocar a foto da casa, de um ambiente ou de uma cena.

<table>
  <tr>
    <td align="center" width="25%"><img src="https://raw.githubusercontent.com/devprbtt/ha-immersive-dashboard/main/docs/images/home.jpg" alt="Início"><br>Início</td>
    <td align="center" width="25%"><img src="https://raw.githubusercontent.com/devprbtt/ha-immersive-dashboard/main/docs/images/rooms.jpg" alt="Ambientes"><br>Ambientes</td>
    <td align="center" width="25%"><img src="https://raw.githubusercontent.com/devprbtt/ha-immersive-dashboard/main/docs/images/lights.jpg" alt="Luzes"><br>Luzes</td>
    <td align="center" width="25%"><img src="https://raw.githubusercontent.com/devprbtt/ha-immersive-dashboard/main/docs/images/climate.jpg" alt="Clima"><br>Clima</td>
  </tr>
  <tr>
    <td align="center" width="25%"><img src="https://raw.githubusercontent.com/devprbtt/ha-immersive-dashboard/main/docs/images/room.jpg" alt="Um ambiente"><br>Um ambiente</td>
    <td align="center" width="25%"><img src="https://raw.githubusercontent.com/devprbtt/ha-immersive-dashboard/main/docs/images/scenes.jpg" alt="Cenas"><br>Cenas</td>
    <td align="center" width="25%"><img src="https://raw.githubusercontent.com/devprbtt/ha-immersive-dashboard/main/docs/images/scene-editor.jpg" alt="Editor de cenas"><br>Editor de cenas</td>
    <td align="center" width="25%"><img src="https://raw.githubusercontent.com/devprbtt/ha-immersive-dashboard/main/docs/images/rooms-editor.jpg" alt="Ambientes e fotos"><br>Ambientes e fotos</td>
  </tr>
</table>

No tablet:

<img src="https://raw.githubusercontent.com/devprbtt/ha-immersive-dashboard/main/docs/images/tablet.jpg" alt="Ambientes no tablet">

### Instalação

<!-- ha-marketplace:exclude-start -->
[![Abrir no Marketplace do Home Assistant](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=devprbtt&repository=ha-immersive-dashboard&category=integration)

Clique no botão acima, ou:

- **Home Assistant 2026.11 ou mais novo:** em **Configurações → Marketplace**, clique em **Adicionar a partir de um link** e cole `https://github.com/devprbtt/ha-immersive-dashboard`.
- **Versões anteriores, com HACS:** abra **⋮ → Repositórios personalizados**, cole o mesmo endereço e escolha o tipo **Integração**.
- **Manualmente:** copie `custom_components/immersive_dashboard` para a pasta `custom_components` da sua configuração.
<!-- ha-marketplace:exclude-end -->

Depois de instalar:

1. Reinicie o Home Assistant.
2. Em **Configurações → Dispositivos e serviços → Adicionar integração**, escolha **Immersive Dashboard**.

A página aparece no menu lateral. Para usá-la dentro de um painel existente, adicione o cartão `custom:immersive-dashboard` em uma visualização do tipo **Painel (cartão único)**.

### Como usar

| Quero… | Onde |
| --- | --- |
| Trocar a foto da casa | **Ajustes**, na tela inicial, e toque na câmera |
| Trocar a foto de um ambiente | Abra o ambiente, vá em **Ajustes** e toque na câmera |
| Mudar a ordem dos ambientes ou ocultar um | **Ajustes → Ambientes e fotos** |
| Ocultar ou ordenar dispositivos | **Ajustes → Ambientes e fotos** e toque no nome do ambiente |
| Criar uma cena | **Cenas → +** |
| Editar uma cena | **Cenas** e toque em ••• |

A forma mais rápida de criar uma cena: deixe a casa como você quer, toque em **+** e depois em **Usar estado atual**. Só administradores podem editar.

### Áudio e vídeo

Em **Ajustes → Áudio e vídeo**, diga como os aparelhos estão ligados entre si: por exemplo, Apple TV → receiver na entrada HDMI 1, e receiver → TV na entrada HDMI 2. Cada fonte vira um serviço no ambiente do último aparelho.

- **Tocar no ícone** liga os aparelhos, escolhe as entradas e abre os controles.
- **O botão de energia** desliga tudo, menos o que outro ambiente estiver usando.
- **O volume** é uma barra quando o aparelho informa o volume atual, e botões + e − quando não informa.
- **Aparelhos por infravermelho**, que só existem como botões no Home Assistant, entram em **Aparelho por comandos**. Como não informam se estão ligados, a página lembra o último comando.
- Cada serviço também é um interruptor, para usar em cenas, automações e por voz.

Há controle por gestos para Apple TV, LG webOS, Kodi, Android TV, Roku e TVs Samsung. Uma TV ou Apple TV sem conexões também funciona sozinha.

### Bom saber

- As fotos dos ambientes são as fotos das áreas do Home Assistant. Trocar em um lugar troca no outro.
- Um ambiente aparece quando tem algum dispositivo que a página controla. Entidades ocultas no Home Assistant não aparecem.
- A página usa o idioma do perfil de cada usuário. Para fixar português ou inglês para todos, veja **Ajustes → Ambientes e fotos**.
- **Testar** aplica a cena de verdade: as luzes e cortinas se movem.
- Cenas escritas à mão em YAML ou vindas de outras integrações aparecem na lista, mas só a foto, a posição e a visibilidade podem ser mudadas aqui.
- Remover a integração apaga as escolhas da página. Suas cenas e fotos de áreas continuam no Home Assistant.

## English

A full-screen home control page for Home Assistant, made for phones, tablets and wall panels. It builds itself from the **areas** and **devices** you already have. No YAML needed.

- **Home:** a bar of services (lights, shades, climate, audio, cameras, security) showing only what the home has.
- **Rooms:** each area with its own photo and its own services.
- **Scenes:** create, edit, test and delete scenes on the page itself. They are normal Home Assistant scenes, so they also work in automations and with voice assistants.
- **Photos:** tap the camera to change the photo of the home, a room or a scene.

<table>
  <tr>
    <td align="center" width="25%"><img src="https://raw.githubusercontent.com/devprbtt/ha-immersive-dashboard/main/docs/images/home.jpg" alt="Home"><br>Home</td>
    <td align="center" width="25%"><img src="https://raw.githubusercontent.com/devprbtt/ha-immersive-dashboard/main/docs/images/rooms.jpg" alt="Rooms"><br>Rooms</td>
    <td align="center" width="25%"><img src="https://raw.githubusercontent.com/devprbtt/ha-immersive-dashboard/main/docs/images/lights.jpg" alt="Lights"><br>Lights</td>
    <td align="center" width="25%"><img src="https://raw.githubusercontent.com/devprbtt/ha-immersive-dashboard/main/docs/images/climate.jpg" alt="Climate"><br>Climate</td>
  </tr>
  <tr>
    <td align="center" width="25%"><img src="https://raw.githubusercontent.com/devprbtt/ha-immersive-dashboard/main/docs/images/room.jpg" alt="A room"><br>A room</td>
    <td align="center" width="25%"><img src="https://raw.githubusercontent.com/devprbtt/ha-immersive-dashboard/main/docs/images/scenes.jpg" alt="Scenes"><br>Scenes</td>
    <td align="center" width="25%"><img src="https://raw.githubusercontent.com/devprbtt/ha-immersive-dashboard/main/docs/images/scene-editor.jpg" alt="Scene editor"><br>Scene editor</td>
    <td align="center" width="25%"><img src="https://raw.githubusercontent.com/devprbtt/ha-immersive-dashboard/main/docs/images/rooms-editor.jpg" alt="Rooms and photos"><br>Rooms and photos</td>
  </tr>
</table>

On a tablet:

<img src="https://raw.githubusercontent.com/devprbtt/ha-immersive-dashboard/main/docs/images/tablet.jpg" alt="Rooms on a tablet">

### Installation

<!-- ha-marketplace:exclude-start -->
[![Open in the Home Assistant Marketplace](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=devprbtt&repository=ha-immersive-dashboard&category=integration)

Use the button above, or:

- **Home Assistant 2026.11 or newer:** in **Settings → Marketplace**, choose **Add from link** and paste `https://github.com/devprbtt/ha-immersive-dashboard`.
- **Older versions, with HACS:** open **⋮ → Custom repositories**, paste the same address and choose the type **Integration**.
- **By hand:** copy `custom_components/immersive_dashboard` to the `custom_components` folder of your configuration.
<!-- ha-marketplace:exclude-end -->

After installing:

1. Restart Home Assistant.
2. In **Settings → Devices & services → Add integration**, choose **Immersive Dashboard**.

The page appears in the sidebar. To use it inside an existing dashboard, add the card `custom:immersive-dashboard` to a view of type **Panel (single card)**.

### How to use it

| I want to… | Where |
| --- | --- |
| Change the home photo | **Settings** on the home screen, then tap the camera |
| Change a room's photo | Open the room, go to **Settings**, then tap the camera |
| Reorder rooms or hide one | **Settings → Rooms and photos** |
| Hide or reorder devices | **Settings → Rooms and photos**, then tap the room's name |
| Create a scene | **Scenes → +** |
| Edit a scene | **Scenes**, then tap ••• |

The quickest way to create a scene: set the house the way you want it, tap **+**, then **Use current state**. Only administrators can edit.

### Audio and video

In **Settings → Audio and video**, say how the devices are connected: for example, Apple TV → receiver on input HDMI 1, and receiver → TV on input HDMI 2. Each source becomes a service in the room of the last device.

- **Tapping the icon** turns the devices on, selects the inputs and opens the controls.
- **The power button** turns everything off, except what another room is using.
- **Volume** is a slider when the device reports its current volume, and + and − buttons when it does not.
- **Infrared devices** that only exist as buttons in Home Assistant are added under **Device made of commands**. They cannot report whether they are on, so the page remembers the last command.
- Each service is also a switch, for scenes, automations and voice.

Swipe controls are available for Apple TV, LG webOS, Kodi, Android TV, Roku and Samsung TVs. A TV or Apple TV without connections also works on its own.

### Good to know

- Room photos are the Home Assistant area pictures. Changing one changes the other.
- A room appears when it has a device this page controls. Entities hidden in Home Assistant do not appear.
- The page uses the language of each user's profile. To fix it to Portuguese or English for everyone, see **Settings → Rooms and photos**.
- **Test** applies the scene for real: lights and shades will move.
- Scenes written by hand in YAML or coming from other integrations are listed, but only their photo, position and visibility can be changed here.
- Removing the integration deletes the choices made on the page. Your scenes and area pictures stay in Home Assistant.

## License

Code: [MIT](LICENSE). The Montserrat font is under the [SIL Open Font License](custom_components/immersive_dashboard/frontend/OFL.txt).

The photos in the screenshots are public domain (CC0), from [rawpixel](https://www.rawpixel.com/public-domain) and [StockSnap](https://stocksnap.io) (Burst, Markus Spiske, Matt Bango, World Travel Adventures). They show a demo home and are not part of the integration.
