/*
  All the links live here. To add one, drop a line into the right subfolder:
    ["Name", "https://address", "What it's for."],
  Add a new folder or subfolder by copying an existing block; the tabs build themselves.
*/
(() => {
const D = "https://docs.godotengine.org/en/stable/";
const T = D + "tutorials/";
const C = (name) => `${D}classes/class_${name.toLowerCase()}.html`;

window.FOLDERS = [
  {
    id: "workflow", name: "Workflow", color: "#6bcbfb",
    about: "Claude Code driving Godot, Blender and Aseprite, then testing what came out.",
    subs: [
      { name: "Claude Code", links: [
        ["Claude Code docs", "https://code.claude.com/docs/en/overview", "What Claude Code can do and how to set it up."],
        ["Skills", "https://code.claude.com/docs/en/skills", "Save a repeated job, such as playtesting a build, as a reusable command."],
        ["Subagents", "https://code.claude.com/docs/en/sub-agents", "Define helpers such as a GDScript reviewer with their own instructions."],
        ["Hooks", "https://code.claude.com/docs/en/hooks", "Run a script automatically, for example a Godot parse check after each edit."],
        ["Connecting MCP servers", "https://code.claude.com/docs/en/mcp", "How to register the Godot, Blender and Aseprite servers."],
      ]},
      { name: "MCP servers", links: [
        ["godot-mcp", "https://github.com/Coding-Solo/godot-mcp", "Lets Claude open the editor, run a project and read its debug output."],
        ["Blender MCP", "https://projects.blender.org/lab/blender_mcp", "Lets Claude build and inspect models in a running Blender."],
        ["aseprite-mcp", "https://github.com/diivi/aseprite-mcp", "Lets Claude draw and animate pixel art in Aseprite."],
        ["REA", "https://github.com/morluto/rea", "Reverse engineering tools for studying how shipped software works."],
        ["GitHub MCP server", "https://github.com/github/github-mcp-server", "Lets Claude work with repositories, issues and pull requests."],
      ]},
      { name: "Testing and debugging", links: [
        ["Godot command line", T + "editor/command_line_tutorial.html", "Flags for headless runs, scripts, exports and movie capture."],
        ["Debugging tools", T + "scripting/debug/overview_of_debugging_tools.html", "Breakpoints, remote scene tree and visible collision shapes."],
        ["The profiler", T + "scripting/debug/the_profiler.html", "Find which functions are eating frame time."],
        ["GUT", "https://github.com/bitwes/Gut", "Unit testing framework for GDScript."],
        ["gdUnit4", "https://github.com/MikeSchulze/gdUnit4", "Testing with scene runners that simulate input."],
        ["Movie Maker mode", T + "animation/creating_movies.html", "Record perfectly smooth video of a game for checks and trailers."],
      ]},
      { name: "Notes and version control", links: [
        ["Obsidian Help", "https://help.obsidian.md/", "Links, properties and search for the project notes vault."],
        ["Version control in Godot", T + "best_practices/version_control_systems.html", "Which files to ignore and how to set up Git for a project."],
        ["Pro Git", "https://git-scm.com/book/en/v2", "Free book covering everything from commits to recovery."],
      ]},
    ],
  },
  {
    id: "code", name: "GDScript", color: "#8aa6ff",
    about: "The language, how to structure a project, and saving data.",
    subs: [
      { name: "Language", links: [
        ["GDScript reference", T + "scripting/gdscript/gdscript_basics.html", "Syntax and built-in behaviour of the language."],
        ["Static typing", T + "scripting/gdscript/static_typing.html", "Catch mistakes early and get faster code."],
        ["Style guide", T + "scripting/gdscript/gdscript_styleguide.html", "Official naming and ordering conventions."],
        ["GDQuest", "https://www.gdquest.com/", "Practical Godot tutorials and free learning apps."],
      ]},
      { name: "Structure", links: [
        ["Best practices", T + "best_practices/index.html", "When to use scenes, scripts, autoloads and resources."],
        ["Signals", D + "getting_started/step_by_step/signals.html", "Let nodes talk without holding references to each other."],
        ["Resources", T + "scripting/resources.html", "Store items, stats and levels as data files."],
        ["Game Programming Patterns", "https://gameprogrammingpatterns.com/contents.html", "Free book on state machines, object pools and game loops."],
      ]},
      { name: "Saving and examples", links: [
        ["Saving games", T + "io/saving_games.html", "The standard way to write and load game state."],
        ["File paths", T + "io/data_paths.html", "How res:// and user:// map to real folders."],
        ["Official demo projects", "https://github.com/godotengine/godot-demo-projects", "Small working projects for almost every engine feature."],
        ["Awesome Godot", "https://github.com/godotengine/awesome-godot", "Curated list of addons, templates and games."],
      ]},
    ],
  },
  {
    id: "shaders", name: "Shaders", color: "#d49bf5",
    about: "Spatial, canvas, sky and particle shaders in Godot's shading language.",
    subs: [
      { name: "Godot reference", links: [
        ["Shading language", T + "shaders/shader_reference/shading_language.html", "Types, functions and uniforms."],
        ["Spatial shaders", T + "shaders/shader_reference/spatial_shader.html", "Every built-in for 3D surfaces."],
        ["CanvasItem shaders", T + "shaders/shader_reference/canvas_item_shader.html", "Built-ins for 2D and UI effects."],
        ["Sky shaders", T + "shaders/shader_reference/sky_shader.html", "Draw skies, clouds, stars and sun discs."],
        ["Particle shaders", T + "shaders/shader_reference/particle_shader.html", "Control particle motion on the GPU."],
        ["Screen-reading shaders", T + "shaders/screen-reading_shaders.html", "Refraction, blur and post-processing from the screen texture."],
        ["Converting GLSL", T + "shaders/converting_glsl_to_godot_shaders.html", "Port Shadertoy and GLSL code to Godot."],
      ]},
      { name: "Learn and techniques", links: [
        ["The Book of Shaders", "https://thebookofshaders.com/", "Gentle, interactive introduction to fragment shaders."],
        ["Inigo Quilez articles", "https://iquilezles.org/articles/", "Distance functions, raymarching, noise and smooth blending maths."],
        ["Catlike Coding: waves", "https://catlikecoding.com/unity/tutorials/flow/waves/", "Gerstner waves from scratch. Written for Unity, but the maths carries over."],
      ]},
      { name: "Examples", links: [
        ["Godot Shaders", "https://godotshaders.com/", "Community shaders you can paste into a project. Check each licence."],
        ["Shadertoy", "https://www.shadertoy.com/", "Study how an effect was made, then port it."],
      ]},
    ],
  },
  {
    id: "procgen", name: "Procedural generation", color: "#7fd68c",
    about: "Terrain, meshes, plants and layouts built by code at runtime.",
    subs: [
      { name: "Meshes", links: [
        ["Procedural geometry", T + "3d/procedural_geometry/index.html", "Overview of the ways to build meshes in code."],
        ["SurfaceTool", C("SurfaceTool"), "Build a mesh vertex by vertex, with normals generated for you."],
        ["ArrayMesh", C("ArrayMesh"), "Fastest route from arrays of vertices to a mesh."],
        ["MultiMesh", T + "performance/using_multimesh.html", "Draw thousands of grass blades, rocks or trees cheaply."],
      ]},
      { name: "Terrain and noise", links: [
        ["FastNoiseLite in Godot", C("FastNoiseLite"), "Every noise setting and fractal option."],
        ["Terrain from noise", "https://www.redblobgames.com/maps/terrain-from-noise/", "Turns noise into islands, elevation and biomes."],
        ["Hydraulic erosion", "https://github.com/SebLague/Hydraulic-Erosion", "Droplet erosion to make noise terrain look weathered. Written for Unity."],
        ["Terrain3D", "https://github.com/TokisanGames/Terrain3D", "Addon for large editable terrains."],
      ]},
      { name: "Maps and dungeons", links: [
        ["Rooms and mazes", "https://journal.stuffwithstuff.com/2014/12/21/rooms-and-mazes/", "A clear algorithm mixing rooms with maze corridors."],
        ["Hexagonal grids", "https://www.redblobgames.com/grids/hexagons/", "Store, draw and path across hex maps."],
        ["Wave Function Collapse", "https://github.com/mxgmn/WaveFunctionCollapse", "Generate layouts that follow the patterns of an example."],
      ]},
      { name: "Plants and randomness", links: [
        ["The Algorithmic Beauty of Plants", "http://algorithmicbotany.org/papers/#abop", "Free book on L-systems for trees and flowers."],
        ["Space colonization trees", "http://algorithmicbotany.org/papers/colonization.egwnp2007.html", "Grow natural branches toward open space."],
        ["Random number generation", T + "math/random_number_generation.html", "Seeds, weighted picks and repeatable worlds."],
      ]},
    ],
  },
  {
    id: "world", name: "3D and physics", color: "#ffa766",
    about: "Scenes, lighting, movement, vehicles and frame rate.",
    subs: [
      { name: "Scene and lighting", links: [
        ["Introduction to 3D", T + "3d/introduction_to_3d.html", "Coordinates, cameras and nodes in 3D."],
        ["Environment and post-processing", T + "3d/environment_and_post_processing.html", "Sky, fog, glow, tonemapping and ambient light."],
        ["Lights and shadows", T + "3d/lights_and_shadows.html", "Light types and how to fix shadow artefacts."],
        ["Renderers compared", T + "rendering/renderers.html", "What Forward+, Mobile and Compatibility each support."],
      ]},
      { name: "Movement and physics", links: [
        ["Physics introduction", T + "physics/physics_introduction.html", "Body types, collision layers and masks."],
        ["CharacterBody", T + "physics/using_character_body_2d.html", "Code-driven movement with sliding and floors."],
        ["RigidBody3D", C("RigidBody3D"), "Apply forces for crates, debris and custom cars."],
        ["Ray casting", T + "physics/ray-casting.html", "Line of sight, aiming and wheel contact checks."],
        ["Fix your timestep", "https://gafferongames.com/post/fix_your_timestep/", "Why physics belongs on a fixed step."],
      ]},
      { name: "Vehicles", links: [
        ["VehicleBody3D", C("VehicleBody3D"), "Godot's built-in car body, good for a quick start."],
        ["Marco Monster: car physics", "https://www.asawicki.info/Mirror/Car%20Physics%20for%20Games/Car%20Physics%20for%20Games.html", "Engine, drag, grip and weight transfer for a custom car model."],
      ]},
      { name: "Performance", links: [
        ["Optimising performance", T + "performance/index.html", "Where to look when the frame rate drops."],
        ["Optimising 3D", T + "performance/optimizing_3d_performance.html", "Culling, level of detail and instancing."],
        ["Occlusion culling", T + "3d/occlusion_culling.html", "Skip drawing what is hidden behind walls."],
      ]},
    ],
  },
  {
    id: "art", name: "Art pipeline", color: "#ff8fab",
    about: "Getting models, textures and sprites from the tool into the game.",
    subs: [
      { name: "Blender", links: [
        ["Blender manual", "https://docs.blender.org/manual/en/latest/", "Modelling, UVs, rigging and animation reference."],
        ["Blender Python API", "https://docs.blender.org/api/current/", "Script model generation and export."],
        ["Available 3D formats", T + "assets_pipeline/importing_3d_scenes/available_formats.html", "Why glTF is the safest way from Blender to Godot."],
        ["Node name suffixes", T + "assets_pipeline/importing_3d_scenes/node_type_customization.html", "Name objects so Godot adds collision and other nodes on import."],
      ]},
      { name: "Aseprite and 2D", links: [
        ["Aseprite docs", "https://www.aseprite.org/docs/", "Layers, tags, slices and sprite sheet export."],
        ["Lospec", "https://lospec.com/", "Colour palettes and pixel art tutorials."],
        ["Importing images", T + "assets_pipeline/importing_images.html", "Compression and filter settings that keep pixels crisp."],
      ]},
      { name: "Free assets", links: [
        ["Kenney", "https://kenney.nl/assets", "Public domain packs, ideal for placeholders."],
        ["Poly Haven", "https://polyhaven.com/", "Public domain HDRIs, textures and models."],
        ["ambientCG", "https://ambientcg.com/", "Public domain PBR materials."],
        ["Godot Asset Library", "https://godotengine.org/asset-library/asset", "Addons and templates, also browsable inside the editor."],
      ]},
    ],
  },
  {
    id: "audio", name: "Audio", color: "#ffd45c",
    about: "Playing sounds, and generating them in code.",
    subs: [
      { name: "In Godot", links: [
        ["Audio buses", T + "audio/audio_buses.html", "Mixing, volume sliders and ducking."],
        ["Audio effects", T + "audio/audio_effects.html", "Reverb, filters, distortion and more."],
        ["Audio streams", T + "audio/audio_streams.html", "Positional and non-positional players."],
        ["AudioStreamGenerator", C("AudioStreamGenerator"), "Synthesise engines, wind and effects sample by sample."],
        ["Sync with audio", T + "audio/sync_with_audio.html", "Line events up with music precisely."],
      ]},
      { name: "Making sounds", links: [
        ["jsfxr", "https://sfxr.me/", "Quick retro pickups, jumps and hits."],
        ["Audacity", "https://www.audacityteam.org/", "Trim, loop and convert audio files."],
        ["Freesound", "https://freesound.org/", "Recorded sounds. Check each clip's licence."],
      ]},
    ],
  },
  {
    id: "ui", name: "UI and 2D", color: "#7fdbc8",
    about: "Menus, HUDs, code-drawn graphics and game feel.",
    subs: [
      { name: "Interface", links: [
        ["Containers", T + "ui/gui_containers.html", "Layouts that resize properly."],
        ["Size and anchors", T + "ui/size_and_anchors.html", "Pin HUD elements to screen edges."],
        ["Theming", T + "ui/gui_skinning.html", "Style every control from one theme."],
        ["Multiple resolutions", T + "rendering/multiple_resolutions.html", "Stretch settings for different screens."],
      ]},
      { name: "2D", links: [
        ["Custom drawing", T + "2d/custom_drawing_in_2d.html", "Draw shapes, gauges and maps from code."],
        ["TileMaps", T + "2d/using_tilemaps.html", "Build levels from tiles with TileMapLayer."],
        ["2D lights and shadows", T + "2d/2d_lights_and_shadows.html", "Mood lighting for 2D scenes."],
      ]},
      { name: "Game feel", links: [
        ["Tween", C("Tween"), "Animate any property from code."],
        ["Easing functions", "https://easings.net/", "Pick how things accelerate and settle."],
        ["Juice it or lose it", "https://www.youtube.com/watch?v=Fy0aCDmgnxg", "Short talk on making a plain game feel alive."],
      ]},
    ],
  },
  {
    id: "ship", name: "Shipping", color: "#b7c3cf",
    about: "Builds, multiplayer and store pages.",
    subs: [
      { name: "Export", links: [
        ["Exporting projects", T + "export/exporting_projects.html", "Templates, presets and packaging."],
        ["Windows export", T + "export/exporting_for_windows.html", "Icons, signing and Windows options."],
        ["Web export", T + "export/exporting_for_web.html", "Browser builds and their limits."],
      ]},
      { name: "Multiplayer", links: [
        ["High-level multiplayer", T + "networking/high_level_multiplayer.html", "ENet hosting, RPCs and authority."],
        ["Fast-paced multiplayer", "https://www.gabrielgambetta.com/client-server-game-architecture.html", "Prediction, reconciliation and lag compensation."],
      ]},
      { name: "Publish", links: [
        ["itch.io creator docs", "https://itch.io/docs/creators/getting-started", "Upload and set up a game page."],
        ["butler", "https://itch.io/docs/butler/", "Push new builds to itch.io from the command line."],
        ["Steamworks docs", "https://partner.steamgames.com/doc/home", "What it takes to release on Steam."],
      ]},
    ],
  },
];
})();
