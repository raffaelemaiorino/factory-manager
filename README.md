# Factory Manager

<p align="center">
  <img src="src/renderer/assets/logo.png" alt="Factory Manager logo" width="620" />
</p>

> Italiano: [`README.it.md`](README.it.md)

Factory Manager is a desktop app for planning factories in **Satisfactory**. Choose what to make and how much you want per minute. The app works out how many machines you need, how much raw material to extract, and how much power the factory will draw.

I built Factory Manager because changing one target meant redoing the math for the whole production chain by hand. You can save your plans on your computer and work offline without an account.

[Download Factory Manager from GitHub](https://github.com/raffaelemaiorino/factory-manager/releases) · [English changelog](CHANGELOG.en.md) · [Novità in italiano](CHANGELOG.md)

## Planning production

Say you want 8 rotors and 10 reinforced iron plates per minute. With the default recipes, you need 200 screws per minute for the rotors and another 120 for the plates. Factory Manager combines both requirements into one step that produces **320 screws per minute**.

The app works backward from your finished products to the raw materials, linking each step to the machines or extractors that supply it. When you change your targets, it rebuilds the chain.

You can also build a plan one recipe at a time. Select an ingredient to find out how to make it. To find a use for an output such as uranium waste, select it to see which recipes consume it.

The catalog lists item descriptions and recipes. **History** shows the resources you’ve viewed recently.

### Power shards and transport limits

Enter the number of power shards you have or select **Unlimited**. The default is zero. When you set a limit, the planner favors machines running at 100% clock speed.

Choose the highest belt and pipe tiers you’ve unlocked. To get those 120 screws per minute to the plate assemblers, you need two Mk.1 belts carrying 60 each or one Mk.2 belt.

The **Line schematic** shows how to split machines across lines. You can adjust machine counts and clock speeds to fit the lines while keeping total output the same.

### Byproduct disposal

Enable **Sink byproducts** to add disposal steps for unused outputs. The planner can route solids to the AWESOME Sink and package fluids when a suitable recipe is available.

### Resources and links between plans

- Choose a source under **Minerals**, **Fluids**, or **Resource wells**. Water and crude oil can come from pumps or wells. Wells also supply nitrogen gas. Set the purity of each satellite node and adjust the pressurizer’s clock speed for the entire well.
- You can split demand for an ingredient across several sources. If another plan makes more than it uses, select **Link from production** to use the surplus.
- Check what each machine consumes and produces. Change any input or output rate, including a byproduct, to recalculate machine counts and clock speeds. If the extractors can’t keep up even at 250% clock speed, the app adds extractors or resource nodes.

You can rename, duplicate, or highlight a plan. Within a plan, you can rename steps and organize them into groups. Reorder the groups or collapse the ones you don’t need to see. They stay collapsed when you reopen the plan.

### Tree view

Read the tree from left to right, from raw materials to finished products. In a power plan, follow the fuel supply to the generators and see their output in MW.

- **Simple** shows machine counts and clock speeds. **Complex** splits machines into rows when a single belt or pipe can’t carry the full load.
- Turn on **Belts/pipes** to see how many belts or pipes each connection needs and which tier to use. This option is off by default.
- **Group tree** shows each group as a single node with just its main inputs and outputs.
- An input marked **(unlinked)** has no assigned source. If it’s marked **(external)**, another plan supplies it.

Drag the background to pan, scroll to zoom, or select **Fit** to see the whole tree. You can move nodes, switch to full screen, and export the tree as a PNG. The app remembers where you placed the nodes when you switch modes.

## Power generation and consumption

Choose a generator and fuel. Start with the power you want to generate in MW or the amount of fuel you have per minute.

For example, 200 units of compacted coal per minute can supply 28 coal generators at 100% clock speed. Together, they generate **2,100 MW** and consume **1,260 m³ of water per minute**.

If you need to manufacture the fuel, select **Create linked fuel production** when creating or rebuilding the plan. Factory Manager builds a separate production plan for the fuel and links it to your generators.

Change the fuel or water consumption, power output, or waste output to recalculate generator counts and clock speeds. Each connected source shows whether it can meet the generators’ demand.

### Power balance

The build summary lists how many buildings of each type you need, along with power shards and Somersloops. The catalog shows the base power draw of each machine and extractor. The planner accounts for overclocking and Somersloops when calculating power use.

The dashboard compares generation with consumption and shows how many MW you have to spare or how far short you are. Charts break down power by generator type, show each chain’s targets, and flag resource shortages.

## Rail transport

Only trains are available for route planning at the moment. Trucks, drones, and other vehicles appear in the list but can’t be selected.

1. Choose the cargo and enter the outbound and return travel times in minutes or seconds.
2. Set the number of trains on the route and choose the belts or pipes at the station. The app divides the load among the trains and calculates the number of freight cars per train, allowing for two ports per platform.
3. Give each solid material its own car or load several materials into the same car. Each fluid needs dedicated cars.

Select a car in the train preview to inspect its inventory slots or tank level. The dashboard shows how many cars you need across all saved routes and links directly to the Transport section.

## Saving and sharing plans

On first launch, Factory Manager sets up the catalog on your computer. On Windows, it stores the database in `%APPDATA%\factory-manager\data\factory-manager.db`. If there’s no database there yet, the app checks the locations used by older versions and copies the most recent database it finds.

Export a production or power plan as JSON to back it up or share it. The file includes your extraction setup and its connections to machines or generators. When you import a plan, the app checks the file format and adds `(import)` to the copy’s name.

## Language and settings

The interface and catalog are available in 25 languages. New installations use English and US number formatting (1,234.56). You can change these settings independently. The app remembers your preferences and displays any missing interface translations in English. Arabic, Hebrew, and Persian have basic right-to-left support.

In Settings, you can change the limits on machine and generator counts. The menu stays visible as you scroll. You can move the calculator and dialogs out of the way to keep your plan in view.

## Updates

At startup, Factory Manager checks GitHub for a newer release. If one is available, a banner offers a download link. You can dismiss it and keep working.

After a Satisfactory update, check important numbers in the game in case the catalog still reflects the previous version.

## Downloading the app

The [Releases page](https://github.com/raffaelemaiorino/factory-manager/releases) lists the Windows installer and a portable `.exe` you can run directly. macOS and Linux packages appear on the same page when available.

The release files are built from this repository with electron-builder. They’re unsigned, so Windows SmartScreen may display a warning. If you prefer to build the app yourself, follow the steps below.

## Running from source

You can run Factory Manager after the first four steps. Step 5 is only for building a package you can distribute.

### 1. Install Node.js

Download [Node.js 26 LTS](https://nodejs.org) for your operating system and install it with the default options. Open PowerShell on Windows or a terminal on macOS or Linux. Check that Node.js and npm are available.

```bash
node -v
npm -v
```

Both commands should print a version number. If your terminal doesn’t recognize them, reopen it and try again.

### 2. Get the source code

If you use Git, run these commands.

```bash
git clone https://github.com/raffaelemaiorino/factory-manager.git
cd factory-manager
```

Alternatively, select **Code → Download ZIP** on the [repository page](https://github.com/raffaelemaiorino/factory-manager). Extract the archive and use `cd` to enter the folder containing `package.json`.

### 3. Install dependencies

Open a terminal in the project folder.

```bash
npm ci
```

This installs the versions recorded in `package-lock.json`. The first launch may download Electron. Run `npm test` to check automatic planning, rate calculations, transport, and bundled assets.

### 4. Start Factory Manager

You can run the app directly on Windows, macOS, or Linux without building an installer.

```bash
npm start
```

For more detailed console logs, start the app in development mode.

```bash
npm run dev
```

### 5. Build a package for your system

If you already ran `npm ci` in step 3, run only the build command for your platform.

```bash
npm ci
npm run build:win     # Windows: NSIS installer + portable exe
npm run build:mac     # macOS: .dmg
npm run build:linux   # Linux: AppImage
```

The packages go in `dist/`. Running `npm run build` is equivalent to `npm run build:win`. The Linux build produces both an AppImage and a `.deb` package.

#### Windows code signing

To sign the files with Authenticode, set the environment variables before running `npm run build:win`. Set `CSC_LINK` (or `WIN_CSC_LINK`) to the path of your `.pfx` or `.p12` certificate and `CSC_KEY_PASSWORD` to its password. electron-builder reads these values during the build.

#### macOS Gatekeeper

The macOS build enables `hardenedRuntime`. Apple hasn’t notarized the package, so Gatekeeper may prevent it from opening. Submitting a build for notarization requires an Apple Developer account.

#### Linux AppImage

Make the `AppImage` executable with `chmod +x` followed by the filename, or use an AppImage launcher. If your distribution requires `libfuse2` and it isn’t installed, you can extract the app and run it from the extracted folder.

```bash
./Factory*.AppImage --appimage-extract
./squashfs-root/factory-manager
```

## Architecture

Factory Manager uses a local SQLite database through [sql.js](https://sql.js.org/), a build of SQLite compiled to WebAssembly. The database lives in Electron’s per-user data folder.

- `electron/` contains the main process. `main.js` manages the window and app lifecycle. `preload.js` exposes the IPC bridge as `window.satisfactory`. The windows use context isolation with Node.js integration disabled. The GitHub update check runs in `update-check.js`. The `production-ui-state-store.js` module saves the production view’s state as JSON.
- `src/database/` contains the schema, migrations, and planning logic. Modules such as `items.js`, `buildings.js`, `production-chains.js`, `auto-plan.js`, and `auto-plan-energy.js` run in the main process. The renderer calls them through IPC. Initial data lives in `seeds/`.
- `src/renderer/` contains the interface. `index.html` loads plain `<script>` files without a bundler. The scripts share a global scope, so their order matters.
- `src/locales/ui/` contains interface translations. Catalog translations live in `src/database/seeds/translations/`.
- `scripts/` contains the manual import tools (`npm run import:*`). See [`scripts/archive/README.md`](scripts/archive/README.md) for the archived generators.

To check interface changes, start the app and try the affected steps.

## Community

Join the [Factory Manager Facebook group](https://www.facebook.com/groups/factorymanager).

## Credits

Thanks to [@loafdaddy](https://github.com/loafdaddy) for the interactive tree view and the automatic planner for production and power. [PR #3](https://github.com/raffaelemaiorino/factory-manager/pull/3) was merged in version **2.0.0**.

## Disclaimer

Factory Manager is an independent, unofficial fan project. It is not affiliated with, endorsed by, sponsored by, or connected to Coffee Stain Studios AB, Coffee Stain Publishing AB, or any other Coffee Stain company.

Satisfactory and its associated names, trademarks, logos, images, icons, game data, and assets belong to Coffee Stain Studios AB and/or their respective owners. Factory Manager claims no rights to this content. References to the game are solely for identification and factory planning.

Factory Manager does not replace Satisfactory, let you play the game, or distribute game files or executables. It is provided as is, without warranties.
