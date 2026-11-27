/**
 * Zestmod Advanced High-Performance Search Engine
 * Features:
 * - Typo-tolerance & Levenshtein fuzzy distance
 * - International accent/diacritic normalization (é, è, ü, ñ, etc.)
 * - Instant single-letter, prefix, word, multi-word & acronym matching
 * - Live grid filtering with relevance ranking on catalog pages
 * - Autocomplete dropdown with direct navigation on product/sub pages
 * - Query parameter pre-filtering (?q=...)
 */
(function () {
  'use strict';

  var APPS = [{"t": "CarX Highway Racing MOD", "s": "carx-highway-racing-mod", "c": "Games", "b": "Zeno", "i": "img/carx drift racing 2.png"}, {"t": "Need for Speed Mobile MOD", "s": "need-for-speed-mobile", "c": "Games", "b": "Zeno", "i": "img/NFS No Limits.jpg"}, {"t": "Call of Duty Mobile MOD", "s": "call-of-duty-mobile-mod", "c": "Games", "b": "Zeno", "i": "img/Call of Duty.png"}, {"t": "EA Sports FC 25 Mobile MOD", "s": "fc-25-mobile-mod", "c": "Games", "b": "Zeno", "i": "img/fcmobilev25.jpg"}, {"t": "PUBG Mobile Lite MOD", "s": "pubg-mobile-lite-mod", "c": "Games", "b": "Zeno", "i": "img/pubgmobile.png"}, {"t": "Free Fire MAX MOD", "s": "free-fire-max-mod", "c": "Games", "b": "Zeno", "i": "img/freefire.png"}, {"t": "Monopoly GO MOD", "s": "monopoly-go-mod", "c": "Games", "b": "Zeno", "i": "img/MonopolyGO.png"}, {"t": "Clash Royale MOD", "s": "clash-royale-mod", "c": "Games", "b": "Zeno", "i": "img/ClashRoyale.png"}, {"t": "Clash of Clans MOD", "s": "clash-of-clans-mod", "c": "Games", "b": "Zeno", "i": "img/ClashOfClans.png"}, {"t": "Brawl Stars MOD", "s": "brawl-stars-mod", "c": "Games", "b": "Zeno", "i": "img/BrawlStars.png"}, {"t": "Subway Surfers MOD", "s": "subway-surfers-mod", "c": "Games", "b": "Zeno", "i": "img/SubwaySurfers.png"}, {"t": "Mediabox HD", "s": "mediabox-hd", "c": "Apps", "b": "Zeno", "i": "img/MediaboxHD.png"}, {"t": "TutuApp VIP", "s": "tutuapp-vip", "c": "Apps", "b": "Zeno", "i": "img/TutuAppVIP.png"}, {"t": "Toca World++", "s": "toca-world", "c": "Games", "b": "Zeno", "i": "img/TocaLife.png"}, {"t": "GeForce Now", "s": "geforce-now", "c": "Apps", "b": "Zeno", "i": "img/GeForceNow.png"}, {"t": "Panda Helper VIP", "s": "panda-helper-vip", "c": "Utilities", "b": "Zeno", "i": "img/PandaHelperVIP.png"}, {"t": "YouTube Vanced", "s": "youtube-vanced", "c": "Utilities", "b": "Zeno", "i": "img/YouTubeVanced.png"}, {"t": "CarBridge", "s": "carbridge", "c": "Utilities", "b": "Zeno", "i": "img/CarBridge.png"}, {"t": "BatteryDoc", "s": "batterydoc", "c": "Utilities", "b": "Zeno", "i": "img/BatteryDoc.png"}, {"t": "Lucky Patcher", "s": "lucky-patcher", "c": "Emulators", "b": "Zeno", "i": "img/LuckyPatcher.png"}, {"t": "GTA 5", "s": "gta-5", "c": "Games", "b": "Zeno", "i": "img/GTA5.png"}, {"t": "Age of origins++", "s": "age-of-origins", "c": "Games", "b": "Zeno", "i": "img/ageoforigins.jpg"}, {"t": "Airline Commander++", "s": "airline-commander", "c": "Games", "b": "Zeno", "i": "img/airlinecommander.png"}, {"t": "Highrise++", "s": "highrise", "c": "Games", "b": "Zeno", "i": "img/Highrise.png"}, {"t": "Legacy of Discord++", "s": "legacy-of-discord", "c": "Games", "b": "Zeno", "i": "img/Legacy of Discord.png"}, {"t": "LoveNikki++", "s": "lovenikki", "c": "Games", "b": "Zeno", "i": "img/Love Nikki Dress Up Queen.png"}, {"t": "Blockman GO++", "s": "blockman-go", "c": "Games", "b": "Zeno", "i": "img/blockmango.png"}, {"t": "Project Makeover++", "s": "project-makeover", "c": "Games", "b": "Zeno", "i": "img/Project Makeover.jpg"}, {"t": "Bloons TD 6", "s": "bloons-td-6", "c": "Games", "b": "Zeno", "i": "img/Bloons TD 6.jpg"}, {"t": "Bloons TD 5", "s": "bloons-td-5", "c": "Games", "b": "Zeno", "i": "img/Bloons TD 5.png"}, {"t": "FarmVille 2++", "s": "farmville-2", "c": "Games", "b": "Zeno", "i": "img/FarmVille 2.png"}, {"t": "F1 Mobile Racing++", "s": "f1-mobile-racing", "c": "Games", "b": "Zeno", "i": "img/F1 Mobile Racing.png"}, {"t": "Archero++", "s": "archero", "c": "Games", "b": "Zeno", "i": "img/Archero.png"}, {"t": "Tank Stars++", "s": "tank-stars", "c": "Games", "b": "Zeno", "i": "img/Tank Stars.png"}, {"t": "Tank Stars MOD MENU", "s": "tank-stars-mod-menu", "c": "Games", "b": "Zeno", "i": "img/Tank Stars.png"}, {"t": "Soul Knight MOD MENU", "s": "soul-knight-mod-menu", "c": "Games", "b": "Zeno", "i": "img/soul knight.jpg"}, {"t": "War Robots MOD MENU", "s": "war-robots-mod-menu", "c": "Games", "b": "Zeno", "i": "img/War Robots.jpg"}, {"t": "Survivor!.io++", "s": "survivor-io", "c": "Games", "b": "Zeno", "i": "img/Survivor.jpg"}, {"t": "Last Day on Earth++", "s": "last-day-on-earth", "c": "Games", "b": "Zeno", "i": "img/last day on earth.jpg"}, {"t": "CarX Drift Racing 2++", "s": "carx-drift-racing-2", "c": "Games", "b": "Zeno", "i": "img/carx drift racing 2.png"}, {"t": "Stick War Legacy++", "s": "stick-war-legacy", "c": "Games", "b": "Zeno", "i": "img/Stick War Legacy.png"}, {"t": "Real Cricket 24++", "s": "real-cricket-24", "c": "Games", "b": "Zeno", "i": "img/real cricket 24 logo.png"}, {"t": "The Sims Mobile++", "s": "the-sims-mobile", "c": "Games", "b": "Zeno", "i": "img/The Sims Mobile.png"}, {"t": "Hill Climb Racing 2++", "s": "hill-climb-racing-2", "c": "Games", "b": "Zeno", "i": "img/Hill Climb Racing 2.png"}, {"t": "Mad Skills Motocross 3++", "s": "mad-skills-motocross-3", "c": "Games", "b": "Zeno", "i": "img/Mad Skills Motocross 3.png"}, {"t": "BOWMASTERS++", "s": "bowmasters", "c": "Games", "b": "Zeno", "i": "img/BOWMASTERS.png"}, {"t": "Idle Miner++", "s": "idle-miner", "c": "Games", "b": "Zeno", "i": "img/Idle Miner.png"}, {"t": "Hill Climb Racing++", "s": "hill-climb-racing", "c": "Games", "b": "Zeno", "i": "img/Hill Climb Racing.png"}, {"t": "Forge of Empires++", "s": "forge-of-empires", "c": "Games", "b": "Zeno", "i": "img/Forge of Empires.png"}, {"t": "Fallout Shelter++", "s": "fallout-shelter", "c": "Games", "b": "Zeno", "i": "img/Fallout Shelter.png"}, {"t": "Azur Lane++", "s": "azur-lane", "c": "Games", "b": "Zeno", "i": "img/Azur Lane.png"}, {"t": "Gardenscapes++", "s": "gardenscapes", "c": "Games", "b": "Zeno", "i": "img/gardenscapes.png"}, {"t": "Homescapes++", "s": "homescapes", "c": "Games", "b": "Zeno", "i": "img/homescapes.png"}, {"t": "Ace Fishing++", "s": "ace-fishing", "c": "Games", "b": "Zeno", "i": "img/acefishing.png"}, {"t": "Airplane Chefs++", "s": "airplane-chefs", "c": "Games", "b": "Zeno", "i": "img/Airplane Chefs.jpg"}, {"t": "Golf Clash++", "s": "golf-clash", "c": "Games", "b": "Zeno", "i": "img/Golf Clash.jpg"}, {"t": "Hempire++", "s": "hempire", "c": "Games", "b": "Zeno", "i": "img/hempire.jpg"}, {"t": "Hero Hunters++", "s": "hero-hunters", "c": "Games", "b": "Zeno", "i": "img/hero hunters.jpg"}, {"t": "Avakin Life++", "s": "avakin-life", "c": "Games", "b": "Zeno", "i": "img/Avakin Life.jpg"}, {"t": "NBA Live Mobile++", "s": "nba-live-mobile", "c": "Games", "b": "Zeno", "i": "img/NBA LIVE.png"}, {"t": "FC Mobile++", "s": "fc-mobile", "c": "Games", "b": "Zeno", "i": "img/fcmobilev25.jpg"}, {"t": "Shadow Fight 2++", "s": "shadow-fight-2", "c": "Games", "b": "Zeno", "i": "img/Shadow Fight 2.png"}, {"t": "ROBLOX MOD MENU", "s": "roblox-mod-menu", "c": "Games", "b": "Zeno", "i": "img/roblox.png"}, {"t": "Mafia City++", "s": "mafia-city", "c": "Games", "b": "Zeno", "i": "img/mafiacity.png"}, {"t": "MeChat++", "s": "mechat", "c": "Games", "b": "Zeno", "i": "img/mechat.png"}, {"t": "Beach Buggy Racing 2++", "s": "beach-buggy-racing-2", "c": "Games", "b": "Zeno", "i": "img/bbracing2.png"}, {"t": "Bitlife++", "s": "bitlife", "c": "Games", "b": "Zeno", "i": "img/bitlife.png"}, {"t": "Moviebox Pro", "s": "moviebox-pro", "c": "Apps", "b": "Zeno", "i": "img/MovieboxPro.png"}, {"t": "Xbox++", "s": "xbox", "c": "Apps", "b": "Zeno", "i": "img/xbox.png"}, {"t": "Sims FreePlay++", "s": "sims-freeplay", "c": "Apps", "b": "Zeno", "i": "img/sims freeplay.jpg"}, {"t": "Carrom Pool++", "s": "carrom-pool", "c": "Apps", "b": "Zeno", "i": "img/CarromDiscPool.png"}, {"t": "Chrome Valley++", "s": "chrome-valley", "c": "Apps", "b": "Zeno", "i": "img/Chrome Valley.png"}, {"t": "NBA Infinite++", "s": "nba-infinite", "c": "Apps", "b": "Zeno", "i": "img/NBA Infinite.png"}, {"t": "Solo Leveling Arise++", "s": "solo-leveling-arise", "c": "Apps", "b": "Zeno", "i": "img/Solo Leveling Arise.png"}, {"t": "Summon Dragons 2++", "s": "summon-dragons-2", "c": "Apps", "b": "Zeno", "i": "img/Summon Dragons 2.webp"}, {"t": "ShortsTV++", "s": "shortstv", "c": "Apps", "b": "Zeno", "i": "img/ShortTV.webp"}, {"t": "Pokemon TCG++", "s": "pokemon-tcg", "c": "Apps", "b": "Zeno", "i": "img/Pokemon TCG Pocket.png"}, {"t": "Pocket FM++", "s": "pocket-fm", "c": "Apps", "b": "Zeno", "i": "img/Pocket FM.png"}, {"t": "ReelShort++", "s": "reelshort", "c": "Apps", "b": "Zeno", "i": "img/ReelShort.png"}, {"t": "Asphalt++", "s": "asphalt", "c": "Apps", "b": "Zeno", "i": "img/Asphalt 9.png"}, {"t": "Capybara GO++", "s": "capybara-go", "c": "Apps", "b": "Zeno", "i": "img/CapybaraGO.png"}, {"t": "Archero 2++", "s": "archero-2", "c": "Apps", "b": "Zeno", "i": "img/archero2.png"}, {"t": "Bounty++", "s": "bounty", "c": "Apps", "b": "Zeno", "i": "img/Bounty.webp"}, {"t": "Hide Online++", "s": "hide-online", "c": "Apps", "b": "Zeno", "i": "img/hide online.webp"}, {"t": "Vice Online++", "s": "vice-online", "c": "Apps", "b": "Zeno", "i": "img/Vice online.png"}, {"t": "Asphalt++", "s": "asphalt-2", "c": "Apps", "b": "Zeno", "i": "img/Asphalt.png"}, {"t": "Dragon Mania Legends++", "s": "dragon-mania-legends", "c": "Apps", "b": "Zeno", "i": "img/Dragon Mania Legends.jpg"}, {"t": "Block Blast++", "s": "block-blast", "c": "Apps", "b": "Zeno", "i": "img/Block Blast.png"}, {"t": "Kingshot++", "s": "kingshot", "c": "Apps", "b": "Zeno", "i": "img/Kingshot.png"}, {"t": "Dark War++", "s": "dark-war", "c": "Apps", "b": "Zeno", "i": "img/Dark War.jpg"}, {"t": "Hamster Kombat++", "s": "hamster-kombat", "c": "Apps", "b": "Zeno", "i": "img/Hamster Kombat.webp"}, {"t": "Car Driving++", "s": "car-driving", "c": "Apps", "b": "Zeno", "i": "img/Extreme Car Driving Simulator.png"}, {"t": "Stick Demon Shadow Fight++", "s": "stick-demon-shadow-fight", "c": "Apps", "b": "Zeno", "i": "img/Stick Demon Shadow Fight.webp"}, {"t": "Shadow Fight 3++", "s": "shadow-fight-3", "c": "Apps", "b": "Zeno", "i": "img/Shadow Fight 3.webp"}, {"t": "Super Bear Adventure++", "s": "super-bear-adventure", "c": "Apps", "b": "Zeno", "i": "img/Super Bear Adventure.png"}, {"t": "Stickman Legends++", "s": "stickman-legends", "c": "Apps", "b": "Zeno", "i": "img/Stickman Legends.png"}, {"t": "MadOut 2++", "s": "madout-2", "c": "Apps", "b": "Zeno", "i": "img/MadOut 2.webp"}, {"t": "PayBack 2++", "s": "payback-2", "c": "Apps", "b": "Zeno", "i": "img/PayBack 2.png"}, {"t": "Castle Crush++", "s": "castle-crush", "c": "Apps", "b": "Zeno", "i": "img/Castle Crush.png"}, {"t": "The Spike++", "s": "the-spike", "c": "Apps", "b": "Zeno", "i": "img/The Spike.webp"}, {"t": "Hungry Shark++", "s": "hungry-shark", "c": "Apps", "b": "Zeno", "i": "img/Hungry Shark.png"}, {"t": "MoboReels++", "s": "moboreels", "c": "Apps", "b": "Zeno", "i": "img/MoboReels.png"}, {"t": "Monster Legends++", "s": "monster-legends", "c": "Apps", "b": "Zeno", "i": "img/Monster Legends.png"}, {"t": "Real Racing 3++", "s": "real-racing-3", "c": "Apps", "b": "Zeno", "i": "img/Real Racing 3.jpg"}, {"t": "Pixel Gun 3D++", "s": "pixel-gun-3d", "c": "Apps", "b": "Zeno", "i": "img/pixel gun 3d.png"}, {"t": "One State RP++", "s": "one-state-rp", "c": "Apps", "b": "Zeno", "i": "img/onestate.png"}, {"t": "Bus Simulator Ultimate++", "s": "bus-simulator-ultimate", "c": "Apps", "b": "Zeno", "i": "img/Bus Simulator Ultimate.png"}, {"t": "Truck Simulator Ultimate++", "s": "truck-simulator-ultimate", "c": "Apps", "b": "Zeno", "i": "img/Truck Simulator Ultimate.png"}, {"t": "SM25++", "s": "sm25", "c": "Apps", "b": "Zeno", "i": "img/soccer manager 2025.png"}, {"t": "Avatar World++", "s": "avatar-world", "c": "Apps", "b": "Zeno", "i": "img/Avatar world.png"}, {"t": "Granny++", "s": "granny", "c": "Apps", "b": "Zeno", "i": "img/Granny.webp"}, {"t": "NFS No Limits++", "s": "nfs-no-limits", "c": "Apps", "b": "Zeno", "i": "img/NFS No Limits.jpg"}, {"t": "Modern Community++", "s": "modern-community", "c": "Apps", "b": "Zeno", "i": "img/modern community.webp"}, {"t": "Gangstar Vegas++", "s": "gangstar-vegas", "c": "Apps", "b": "Zeno", "i": "img/Gangstar Vegas.png"}, {"t": "Looney Tunes++", "s": "looney-tunes", "c": "Apps", "b": "Zeno", "i": "img/Looney Tunes.jpg"}, {"t": "Mad Royale io++", "s": "mad-royale-io", "c": "Apps", "b": "Zeno", "i": "img/Mad Royale.io.png"}, {"t": "SpongeBob Adventures++", "s": "spongebob-adventures", "c": "Apps", "b": "Zeno", "i": "img/SpongeBob Adventures.png"}, {"t": "Sereal++", "s": "sereal", "c": "Apps", "b": "Zeno", "i": "img/sereal.png"}, {"t": "ShortMax++", "s": "shortmax", "c": "Apps", "b": "Zeno", "i": "img/ShortMax.jpg"}, {"t": "GoodShort++", "s": "goodshort", "c": "Apps", "b": "Zeno", "i": "img/GoodShort.webp"}, {"t": "Whatsapp++", "s": "whatsapp", "c": "Apps", "b": "Zeno", "i": "img/whatsapp.png"}, {"t": "PSN++", "s": "psn", "c": "Apps", "b": "Zeno", "i": "img/psn.png"}, {"t": "Omegle++", "s": "omegle", "c": "Apps", "b": "Zeno", "i": "img/omegle.png"}, {"t": "CarFax++", "s": "carfax", "c": "Apps", "b": "Zeno", "i": "img/carfax.png"}, {"t": "Brazzers++", "s": "brazzers", "c": "Apps", "b": "Zeno", "i": "img/brazzers.jpg"}, {"t": "Gmail++", "s": "gmail", "c": "Apps", "b": "Zeno", "i": "img/gmail.png"}, {"t": "Twitter++", "s": "twitter", "c": "Apps", "b": "Zeno", "i": "img/twitter.png"}, {"t": "Showbox", "s": "showbox", "c": "Apps", "b": "Zeno", "i": "img/Showbox.png"}, {"t": "Tweakbox ++", "s": "tweakbox", "c": "Tweaks", "b": "Zeno", "i": "img/Tweakbox.png"}, {"t": "Pokemon GO++", "s": "pokemon-go", "c": "Games", "b": "Zeno", "i": "img/PokemonGO.png"}, {"t": "Megabox HD", "s": "megabox-hd", "c": "Apps", "b": "Zeno", "i": "img/MegaboxHD.png"}, {"t": "Popcorn Time", "s": "popcorn-time", "c": "Apps", "b": "Zeno", "i": "img/PopcornTime.png"}, {"t": "Tinder++", "s": "tinder", "c": "Apps", "b": "Zeno", "i": "img/Tinder.png"}, {"t": "Minecraft++", "s": "minecraft", "c": "Games", "b": "Zeno", "i": "img/mminecraft.png"}, {"t": "OnlyFans++", "s": "onlyfans", "c": "Apps", "b": "Zeno", "i": "img/OnlyFans.png"}, {"t": "Tac++", "s": "tac", "c": "Apps", "b": "Zeno", "i": "img/tik.png"}, {"t": "Smule++", "s": "smule", "c": "Apps", "b": "Zeno", "i": "img/smule.png"}, {"t": "Toomics++", "s": "toomics", "c": "Apps", "b": "Zeno", "i": "img/toomics.png"}, {"t": "Poppo Live++", "s": "poppo-live", "c": "Apps", "b": "Zeno", "i": "img/poppo live.png"}, {"t": "Litmatch++", "s": "litmatch", "c": "Apps", "b": "Zeno", "i": "img/litmatch.png"}, {"t": "Stripchat++", "s": "stripchat", "c": "Apps", "b": "Zeno", "i": "img/stripp.jpg"}, {"t": "xHamster++", "s": "xhamster", "c": "Apps", "b": "Zeno", "i": "img/xhamsterlogo.png"}, {"t": "Tango++", "s": "tango", "c": "Apps", "b": "Zeno", "i": "img/tangoapplogo.png"}, {"t": "Baseball 9++", "s": "baseball-9", "c": "Apps", "b": "Zeno", "i": "img/baseball9applogo.png"}, {"t": "Monopoly GO++", "s": "monopoly-go", "c": "Apps", "b": "Zeno", "i": "img/monopolly goapplogo.png"}, {"t": "Steam++", "s": "steam", "c": "Apps", "b": "Zeno", "i": "img/steam.png"}, {"t": "CarPlay++", "s": "carplay", "c": "Apps", "b": "Zeno", "i": "img/carplay.png"}, {"t": "Chamet++", "s": "chamet", "c": "Apps", "b": "Zeno", "i": "img/chamet.png"}, {"t": "Deezer++", "s": "deezer", "c": "Apps", "b": "Zeno", "i": "img/Deezer.png"}, {"t": "Coin Master++", "s": "coin-master", "c": "Games", "b": "Zeno", "i": "img/CoinMaster.png"}, {"t": "FNAF: Security Breach", "s": "fnaf-security-breach", "c": "Games", "b": "Zeno", "i": "img/SecurityBreach.png"}, {"t": "Pokemon Legends Arceus", "s": "pokemon-legends-arceus", "c": "Games", "b": "Zeno", "i": "img/PokemonArceus.png"}, {"t": "Videostar++", "s": "videostar", "c": "Apps", "b": "Zeno", "i": "img/Videostar.png"}, {"t": "HappyMod++", "s": "happymod", "c": "Emulators", "b": "Zeno", "i": "img/HappyMod.png"}, {"t": "Chegg++", "s": "chegg", "c": "Apps", "b": "Zeno", "i": "img/Chegg.png"}, {"t": "Snapchat++", "s": "snapchat", "c": "Apps", "b": "Zeno", "i": "img/Snapchat.png"}, {"t": "Discord++", "s": "discord", "c": "Apps", "b": "Zeno", "i": "img/Discord.png"}, {"t": "Cash App++", "s": "cash-app", "c": "Tweaks", "b": "Zeno", "i": "img/CashApp.png"}, {"t": "Youtube++", "s": "youtube", "c": "Apps", "b": "Zeno", "i": "img/Youtube.png"}, {"t": "Instagram++", "s": "instagram", "c": "Apps", "b": "Zeno", "i": "img/Instagram.png"}, {"t": "Crunchyroll++", "s": "crunchyroll", "c": "Apps", "b": "Zeno", "i": "img/Crunchyroll.png"}, {"t": "IMVU++", "s": "imvu", "c": "Games", "b": "Zeno", "i": "img/IMVU.png"}, {"t": "Top Eleven++", "s": "top-eleven", "c": "Games", "b": "Zeno", "i": "img/top eleven25.png"}, {"t": "Score Hero++", "s": "score-hero", "c": "Games", "b": "Zeno", "i": "img/score hero.png"}, {"t": "Stumble Guys++", "s": "stumble-guys", "c": "Games", "b": "Zeno", "i": "img/stumbleguys.png"}, {"t": "Stumble Guys MOD MENU", "s": "stumble-guys-mod-menu", "c": "Games", "b": "Zeno", "i": "img/stumbleguys.png"}, {"t": "Candy Crush Saga++", "s": "candy-crush-saga", "c": "Games", "b": "Zeno", "i": "img/candycrushsaga.png"}, {"t": "Cash Frenzy++", "s": "cash-frenzy", "c": "Games", "b": "Zeno", "i": "img/Cash Frenzy.png"}, {"t": "Chapters++", "s": "chapters", "c": "Games", "b": "Zeno", "i": "img/Chapters.jpg"}, {"t": "Cooking Diary++", "s": "cooking-diary", "c": "Games", "b": "Zeno", "i": "img/cooking diarylogo.png"}, {"t": "Covet Fashion++", "s": "covet-fashion", "c": "Games", "b": "Zeno", "i": "img/Covet Fashionlogo.png"}, {"t": "Drift Max Pro++", "s": "drift-max-pro", "c": "Games", "b": "Zeno", "i": "img/Drift Max Pro logo.png"}, {"t": "Dragon City++", "s": "dragon-city", "c": "Games", "b": "Zeno", "i": "img/dragon city logo.png"}, {"t": "Hay Day++", "s": "hay-day", "c": "Games", "b": "Zeno", "i": "img/hayday.png"}, {"t": "Zoo 2 Animal Park++", "s": "zoo-2-animal-park", "c": "Games", "b": "Zeno", "i": "img/zoo2animalpark.png"}, {"t": "Zooba++", "s": "zooba", "c": "Games", "b": "Zeno", "i": "img/zooba.png"}, {"t": "FARMVILLE 3++", "s": "farmville-3", "c": "Games", "b": "Zeno", "i": "img/farmville3.png"}, {"t": "Rise of Kingdoms++", "s": "rise-of-kingdoms", "c": "Games", "b": "Zeno", "i": "img/riseofkingdoms.png"}, {"t": "PK XD++", "s": "pk-xd", "c": "Games", "b": "Zeno", "i": "img/pkxd.png"}, {"t": "Zynga Poker++", "s": "zynga-poker", "c": "Games", "b": "Zeno", "i": "img/zyngapoker.png"}, {"t": "Family Island++", "s": "family-island", "c": "Games", "b": "Zeno", "i": "img/familyisland.jpg"}, {"t": "Fishdom++", "s": "fishdom", "c": "Games", "b": "Zeno", "i": "img/fishdom.png"}, {"t": "Tumile++", "s": "tumile", "c": "Games", "b": "Zeno", "i": "img/tumile.png"}, {"t": "UNO++", "s": "uno", "c": "Games", "b": "Zeno", "i": "img/uno.png"}, {"t": "Call of Duty++", "s": "call-of-duty", "c": "Games", "b": "Zeno", "i": "img/Call of Duty.png"}, {"t": "Blood Strike++", "s": "blood-strike", "c": "Games", "b": "Zeno", "i": "img/Blood Strike.jpg"}, {"t": "CooMeet++", "s": "coomeet", "c": "Games", "b": "Zeno", "i": "img/coomeet.png"}, {"t": "Future Fight++", "s": "future-fight", "c": "Games", "b": "Zeno", "i": "img/Future Fight.jpg"}, {"t": "Jurassic World++", "s": "jurassic-world", "c": "Games", "b": "Zeno", "i": "img/Jurassic World.jpg"}, {"t": "Traffic Rider++", "s": "traffic-rider", "c": "Games", "b": "Zeno", "i": "img/Traffic Rider.png"}, {"t": "Zombie.io++", "s": "zombie-io", "c": "Games", "b": "Zeno", "i": "img/Zombieio.webp"}, {"t": "Mech Arena++", "s": "mech-arena", "c": "Games", "b": "Zeno", "i": "img/mecharena.png"}, {"t": "Dice Dreams++", "s": "dice-dreams", "c": "Games", "b": "Zeno", "i": "img/Dice Dreams.jpg"}, {"t": "Hoop++", "s": "hoop", "c": "Games", "b": "Zeno", "i": "img/Hoop.png"}, {"t": "Yu-Gi-Oh! Duel Links++", "s": "yu-gi-oh-duel-links", "c": "Games", "b": "Zeno", "i": "img/yugioh.jpg"}, {"t": "Ludo King++", "s": "ludo-king", "c": "Games", "b": "Zeno", "i": "img/ludo king.png"}, {"t": "Merge Dragons++", "s": "merge-dragons", "c": "Games", "b": "Zeno", "i": "img/merge dragons.png"}, {"t": "Toon Blast++", "s": "toon-blast", "c": "Games", "b": "Zeno", "i": "img/toon balst.png"}, {"t": "Yalla Ludo++", "s": "yalla-ludo", "c": "Games", "b": "Zeno", "i": "img/yalla ludo.png"}, {"t": "Yalla Parchis++", "s": "yalla-parchis", "c": "Games", "b": "Zeno", "i": "img/yalla parchis.png"}, {"t": "ZEPETO++", "s": "zepeto", "c": "Games", "b": "Zeno", "i": "img/zepeto.png"}, {"t": "BlockStarPlanet++", "s": "blockstarplanet", "c": "Games", "b": "Zeno", "i": "img/blockstarplanet.jpg"}, {"t": "CarX Rally++", "s": "carx-rally", "c": "Games", "b": "Zeno", "i": "img/CarX Rally.png"}, {"t": "Evony++", "s": "evony", "c": "Games", "b": "Zeno", "i": "img/Evony.jpg"}, {"t": "Squad Busters++", "s": "squad-busters", "c": "Games", "b": "Zeno", "i": "img/Squad Busters.webp"}, {"t": "Hunting sniper++", "s": "hunting-sniper", "c": "Games", "b": "Zeno", "i": "img/Hunting sniper.png"}, {"t": "Hunters++", "s": "hunters", "c": "Games", "b": "Zeno", "i": "img/Star Wars Hunters.jpg"}, {"t": "Dokkan Battle++", "s": "dokkan-battle", "c": "Games", "b": "Zeno", "i": "img/Dokkan Battle.webp"}, {"t": "Last War++", "s": "last-war", "c": "Games", "b": "Zeno", "i": "img/Last War.jpg"}, {"t": "Offroad Outlaws++", "s": "offroad-outlaws", "c": "Games", "b": "Zeno", "i": "img/Offroad Outlaws.png"}, {"t": "Parchisi Star++", "s": "parchisi-star", "c": "Games", "b": "Zeno", "i": "img/Parchisi Star.png"}, {"t": "CSR 2++", "s": "csr-2", "c": "Games", "b": "Zeno", "i": "img/csr racing 2.jpg"}, {"t": "Car Parking++", "s": "car-parking", "c": "Games", "b": "Zeno", "i": "img/car parking.webp"}, {"t": "Car Parking 2++", "s": "car-parking-2", "c": "Games", "b": "Zeno", "i": "img/car parking 2.jpg"}, {"t": "8 Ball Pool MOD MENU", "s": "8-ball-pool-mod-menu", "c": "Games", "b": "Zeno", "i": "img/8 ball pool.png"}, {"t": "Among Us MOD MENU", "s": "among-us-mod-menu", "c": "Games", "b": "Zeno", "i": "img/among us.png"}, {"t": "Bowmasters MOD MENU", "s": "bowmasters-mod-menu", "c": "Games", "b": "Zeno", "i": "img/BOWMASTERS.png"}, {"t": "COD Warzone MOD MENU", "s": "cod-warzone-mod-menu", "c": "Games", "b": "Zeno", "i": "img/CODWarzone Mobile.webp"}, {"t": "FR Legends++", "s": "fr-legends", "c": "Games", "b": "Zeno", "i": "img/FR Legends.png"}, {"t": "PvZ 2++", "s": "pvz-2", "c": "Games", "b": "Zeno", "i": "img/PvZ 2.png"}, {"t": "Shadow Fight 4++", "s": "shadow-fight-4", "c": "Games", "b": "Zeno", "i": "img/Shadow Fight 4.png"}, {"t": "BB Racing++", "s": "bb-racing", "c": "Games", "b": "Zeno", "i": "img/bb racing.png"}, {"t": "DB LEGENDS MOD MENU", "s": "db-legends-mod-menu", "c": "Games", "b": "Zeno", "i": "img/dblegends2.png"}, {"t": "FRAG Pro Shooter++", "s": "frag-pro-shooter", "c": "Games", "b": "Zeno", "i": "img/FRAG Pro Shooter.jpg"}, {"t": "Mini Militia++", "s": "mini-militia", "c": "Games", "b": "Zeno", "i": "img/Mini Militia.png"}, {"t": "Wuthering Waves++", "s": "wuthering-waves", "c": "Games", "b": "Zeno", "i": "img/Wuthering Waves.png"}, {"t": "Dragon Ball Legends++", "s": "dragon-ball-legends", "c": "Games", "b": "Zeno", "i": "img/dblegends2.png"}, {"t": "Skullgirls++", "s": "skullgirls", "c": "Games", "b": "Zeno", "i": "img/Skullgirls.png"}, {"t": "NBA2K24 MOD MENU", "s": "nba2k24-mod-menu", "c": "Games", "b": "Zeno", "i": "img/NBA2K24.webp"}, {"t": "Plants vs Zombies MOD MENU", "s": "plants-vs-zombies-mod-menu", "c": "Games", "b": "Zeno", "i": "img/Plants vs Zombies.webp"}, {"t": "AFK Arena++", "s": "afk-arena", "c": "Games", "b": "Zeno", "i": "img/afkarenalogo.png"}, {"t": "Dragon Raja++", "s": "dragon-raja", "c": "Games", "b": "Zeno", "i": "img/Dragon Raja.jpg"}, {"t": "Family Farm Adventure++", "s": "family-farm-adventure", "c": "Games", "b": "Zeno", "i": "img/Family Farm Adventure.jpg"}, {"t": "Sonic Forces++", "s": "sonic-forces", "c": "Games", "b": "Zeno", "i": "img/sonicforcesspeed.png"}, {"t": "Township++", "s": "township", "c": "Games", "b": "Zeno", "i": "img/Township.png"}, {"t": "DLS26++", "s": "dls26", "c": "Games", "b": "Zeno", "i": "img/dls26.png"}, {"t": "DLS25++", "s": "dls25", "c": "Games", "b": "Zeno", "i": "img/dlsv25.png"}, {"t": "eFootball++", "s": "efootball", "c": "Games", "b": "Zeno", "i": "img/efootballv25.webp"}, {"t": "Madden NFL++", "s": "madden-nfl", "c": "Games", "b": "Zeno", "i": "img/Madden NFL 25.png"}, {"t": "Macro++", "s": "macro", "c": "Games", "b": "Zeno", "i": "img/macro.png"}, {"t": "Match Masters++", "s": "match-masters", "c": "Games", "b": "Zeno", "i": "img/match masters.png"}, {"t": "Seaside Escape++", "s": "seaside-escape", "c": "Games", "b": "Zeno", "i": "img/seaside escape.webp"}, {"t": "AFK Journey++", "s": "afk-journey", "c": "Games", "b": "Zeno", "i": "img/AFK JOURNEY.png"}, {"t": "Whiteout Survival++", "s": "whiteout-survival", "c": "Games", "b": "Zeno", "i": "img/Whiteout Survival.jpg"}, {"t": "Tabou Stories++", "s": "tabou-stories", "c": "Games", "b": "Zeno", "i": "img/tabou.jpg"}, {"t": "SOULS++", "s": "souls", "c": "Games", "b": "Zeno", "i": "img/Souls.png"}, {"t": "Rush Royale++", "s": "rush-royale", "c": "Games", "b": "Zeno", "i": "img/Rush Royale.webp"}, {"t": "Warcraft Rumble++", "s": "warcraft-rumble", "c": "Games", "b": "Zeno", "i": "img/Warcraft Rumble.png"}, {"t": "Love Sparks++", "s": "love-sparks", "c": "Games", "b": "Zeno", "i": "img/love sparks.webp"}, {"t": "Choices++", "s": "choices", "c": "Games", "b": "Zeno", "i": "img/choices.webp"}, {"t": "Bingo Blitz++", "s": "bingo-blitz", "c": "Games", "b": "Zeno", "i": "img/Bingo Blitz.jpg"}, {"t": "Beatstar++", "s": "beatstar", "c": "Games", "b": "Zeno", "i": "img/Beatstar.png"}, {"t": "No Limit Drag Racing 2++", "s": "no-limit-drag-racing-2", "c": "Games", "b": "Zeno", "i": "img/No Limit 2.webp"}, {"t": "Cookie Run Kingdom++", "s": "cookie-run-kingdom", "c": "Games", "b": "Zeno", "i": "img/cookie run kingdom.jpg"}, {"t": "DramaBox++", "s": "dramabox", "c": "Games", "b": "Zeno", "i": "img/DramaBox.jpg"}, {"t": "My Perfect Hotel++", "s": "my-perfect-hotel", "c": "Games", "b": "Zeno", "i": "img/My Perfect Hotel.png"}, {"t": "Kiss Kiss++", "s": "kiss-kiss", "c": "Games", "b": "Zeno", "i": "img/Kiss Kiss.png"}, {"t": "Rebel Racing++", "s": "rebel-racing", "c": "Games", "b": "Zeno", "i": "img/Rebel Racing.png"}, {"t": "Royal Match++", "s": "royal-match", "c": "Games", "b": "Zeno", "i": "img/Royal Match.png"}, {"t": "Simcity Buildit++", "s": "simcity-buildit", "c": "Games", "b": "Zeno", "i": "img/simcitybuildit.jpg"}, {"t": "AutoClicker", "s": "autoclicker", "c": "Apps", "b": "Zeno", "i": "img/PandaClicker.png"}, {"t": "Unlocker++", "s": "unlocker", "c": "Apps", "b": "Zeno", "i": "img/unlocker.jpg"}, {"t": "Pornhub++", "s": "pornhub", "c": "Apps", "b": "Zeno", "i": "img/pornhub.jpg"}, {"t": "mGamer++", "s": "mgamer", "c": "Apps", "b": "Zeno", "i": "img/mgamer.png"}, {"t": "SoLive++", "s": "solive", "c": "Apps", "b": "Zeno", "i": "img/solive.png"}, {"t": "StreamKar++", "s": "streamkar", "c": "Apps", "b": "Zeno", "i": "img/streamkar.png"}, {"t": "Boo++", "s": "boo", "c": "Apps", "b": "Zeno", "i": "img/boo app logo.jpg"}, {"t": "Storytel++", "s": "storytel", "c": "Apps", "b": "Zeno", "i": "img/storytel.png"}, {"t": "Joi++", "s": "joi", "c": "Apps", "b": "Zeno", "i": "img/joilogo.png"}, {"t": "Rooter++", "s": "rooter", "c": "Apps", "b": "Zeno", "i": "img/rooterlogo.jpg"}, {"t": "Chaturbate++", "s": "chaturbate", "c": "Apps", "b": "Zeno", "i": "img/chaturbatelogo.png"}, {"t": "BabelNovel++", "s": "babelnovel", "c": "Apps", "b": "Zeno", "i": "img/BabelNovellogo.png"}, {"t": "Messenger++", "s": "messenger", "c": "Apps", "b": "Zeno", "i": "img/messenger.png"}, {"t": "Azar++", "s": "azar", "c": "Apps", "b": "Zeno", "i": "img/azar.png"}, {"t": "Tagged++", "s": "tagged", "c": "Apps", "b": "Zeno", "i": "img/tagged.png"}, {"t": "Radio++", "s": "radio", "c": "Apps", "b": "Zeno", "i": "img/radio.png"}, {"t": "BimmerLink++", "s": "bimmerlink", "c": "Apps", "b": "Zeno", "i": "img/bimmerlink.png"}, {"t": "BimmerCode++", "s": "bimmercode", "c": "Apps", "b": "Zeno", "i": "img/bimmercode.png"}, {"t": "Car scanner pro++", "s": "car-scanner-pro", "c": "Apps", "b": "Zeno", "i": "img/Car scanner pro.png"}, {"t": "Cooking Fever++", "s": "cooking-fever", "c": "Apps", "b": "Zeno", "i": "img/cooking fever.webp"}, {"t": "Dungeon Hunter 6++", "s": "dungeon-hunter-6", "c": "Apps", "b": "Zeno", "i": "img/dungeon hunter 6.png"}, {"t": "Legend of Mushroom++", "s": "legend-of-mushroom", "c": "Apps", "b": "Zeno", "i": "img/Legend of Mushroom.jpg"}, {"t": "Badoo++", "s": "badoo", "c": "Apps", "b": "Zeno", "i": "img/badoo.jpg"}, {"t": "Duolingo++", "s": "duolingo", "c": "Apps", "b": "Zeno", "i": "img/duolingo.png"}, {"t": "FaceAppPRO++", "s": "faceapppro", "c": "Apps", "b": "Zeno", "i": "img/faceapppro.png"}, {"t": "CapCut Pro++", "s": "capcut-pro", "c": "Apps", "b": "Zeno", "i": "img/cupcat.png"}, {"t": "PhotoRoom++", "s": "photoroom", "c": "Apps", "b": "Zeno", "i": "img/photoroom.png"}, {"t": "Webnovel++", "s": "webnovel", "c": "Apps", "b": "Zeno", "i": "img/webnovellogo.jpg"}, {"t": "Hily++", "s": "hily", "c": "Apps", "b": "Zeno", "i": "img/hilylogo.png"}, {"t": "MoboReader++", "s": "moboreader", "c": "Apps", "b": "Zeno", "i": "img/moboreaderlogo.jpg"}, {"t": "GoodNovel++", "s": "goodnovel", "c": "Apps", "b": "Zeno", "i": "img/goodnovellogo.png"}, {"t": "CUPI CHAT++", "s": "cupi-chat", "c": "Apps", "b": "Zeno", "i": "img/cupichatlogo.png"}, {"t": "Wattpad++", "s": "wattpad", "c": "Apps", "b": "Zeno", "i": "img/wattpad.png"}, {"t": "Wizz++", "s": "wizz", "c": "Apps", "b": "Zeno", "i": "img/Wizz applogo.png"}, {"t": "SuperLive++", "s": "superlive", "c": "Apps", "b": "Zeno", "i": "img/superlivelogo.png"}, {"t": "AltStore", "s": "altstore", "c": "Apps", "b": "Zeno", "i": "img/AltStore.png"}, {"t": "Episode++", "s": "episode", "c": "Games", "b": "Zeno", "i": "img/Episode.png"}, {"t": "Fortnite Mobile", "s": "fortnite-mobile", "c": "Games", "b": "Zeno", "i": "img/Fortnite.png"}, {"t": "Head Ball 2++", "s": "head-ball-2", "c": "Games", "b": "Zeno", "i": "img/headball2logo.jpg"}, {"t": "Genshin Impact++", "s": "genshin-impact", "c": "Games", "b": "Zeno", "i": "img/GenshinImpactlogo.jpg"}, {"t": "My Singing Monsters++", "s": "my-singing-monsters", "c": "Games", "b": "Zeno", "i": "img/MySingingMonsterlogo.jpg"}, {"t": "King's Choice++", "s": "king-s-choice", "c": "Games", "b": "Zeno", "i": "img/KingsChoicelogo.png"}, {"t": "Boxing Star++", "s": "boxing-star", "c": "Games", "b": "Zeno", "i": "img/boxingstarlogo.jpg"}, {"t": "Free Fire++", "s": "free-fire", "c": "Games", "b": "Zeno", "i": "img/freefire.png"}, {"t": "Mobile Legends++", "s": "mobile-legends", "c": "Games", "b": "Zeno", "i": "img/mobilelegends.png"}, {"t": "PUBG MOBILE++", "s": "pubg-mobile", "c": "Games", "b": "Zeno", "i": "img/pubgmobile.png"}, {"t": "Rocket League SideSwipe++", "s": "rocket-league-sideswipe", "c": "Games", "b": "Zeno", "i": "img/RocketLeagueSide.jpg"}, {"t": "Master Royale Infinity", "s": "master-royale-infinity", "c": "Games", "b": "Zeno", "i": "img/MasterRoyale.png"}, {"t": "Poppy Playtime++", "s": "poppy-playtime", "c": "Games", "b": "Zeno", "i": "img/PoppyPlaytime.png"}, {"t": "Delta", "s": "delta", "c": "Emulators", "b": "Zeno", "i": "img/Delta.png"}, {"t": "Delta Executor", "s": "delta-executor", "c": "Emulators", "b": "Zeno", "i": "img/Delta Executor.jpg"}, {"t": "iNDS", "s": "inds", "c": "Emulators", "b": "Zeno", "i": "img/iNDS.png"}, {"t": "BTC Miner", "s": "btc-miner", "c": "Apps", "b": "Zeno", "i": "img/BTCMiner.png"}, {"t": "Unc0ver", "s": "unc0ver", "c": "Apps", "b": "Zeno", "i": "img/Unc0ver.png"}, {"t": "AdBlocker++", "s": "adblocker", "c": "Apps", "b": "Zeno", "i": "img/AdBlocker.png"}, {"t": "FNF Mobile", "s": "fnf-mobile", "c": "Games", "b": "Zeno", "i": "img/FNFMobile.png"}, {"t": "ZiniTevi++", "s": "zinitevi", "c": "Tweaks", "b": "Zeno", "i": "img/Zinitevi.png"}, {"t": "Pandalive++", "s": "pandalive", "c": "Tweaks", "b": "Zeno", "i": "img/Pandalive.png"}, {"t": "Livu++", "s": "livu", "c": "Tweaks", "b": "Zeno", "i": "img/Livu.png"}, {"t": "Canva++", "s": "canva", "c": "Tweaks", "b": "Zeno", "i": "img/canva.png"}, {"t": "Warpath++", "s": "warpath", "c": "Tweaks", "b": "Zeno", "i": "img/Warpath.png"}, {"t": "War and Order++", "s": "war-and-order", "c": "Tweaks", "b": "Zeno", "i": "img/War and Order.png"}, {"t": "Blooket++", "s": "blooket", "c": "Tweaks", "b": "Zeno", "i": "img/blooket.jpg"}, {"t": "Train Station 2++", "s": "train-station-2", "c": "Tweaks", "b": "Zeno", "i": "img/Train Station 2.png"}, {"t": "Top Drives++", "s": "top-drives", "c": "Tweaks", "b": "Zeno", "i": "img/Top Drives.png"}, {"t": "Squad Alpha++", "s": "squad-alpha", "c": "Tweaks", "b": "Zeno", "i": "img/Squad Alpha.png"}, {"t": "Raise of Kingdoms++", "s": "raise-of-kingdoms", "c": "Tweaks", "b": "Zeno", "i": "img/Raise of Kingdoms.png"}, {"t": "Maskgun++", "s": "maskgun", "c": "Tweaks", "b": "Zeno", "i": "img/Maskgun.png"}, {"t": "Idle Heroes++", "s": "idle-heroes", "c": "Tweaks", "b": "Zeno", "i": "img/Idle Heroes.png"}, {"t": "The Grand Mafia++", "s": "the-grand-mafia", "c": "Tweaks", "b": "Zeno", "i": "img/The grand mafia.png"}, {"t": "Rocket Royale++", "s": "rocket-royale", "c": "Tweaks", "b": "Zeno", "i": "img/Rocket Royale.png"}, {"t": "Dreame++", "s": "dreame", "c": "Tweaks", "b": "Zeno", "i": "img/dreame.png"}, {"t": "Bigo Live++", "s": "bigo-live", "c": "Tweaks", "b": "Zeno", "i": "img/bigolive.png"}, {"t": "Webtoon++", "s": "webtoon", "c": "Tweaks", "b": "Zeno", "i": "img/webtoon.png"}, {"t": "Yubo++", "s": "yubo", "c": "Tweaks", "b": "Zeno", "i": "img/yubologo.jpg"}, {"t": "Bilibili Comics++", "s": "bilibili-comics", "c": "Tweaks", "b": "Zeno", "i": "img/bilibilicomics.png"}, {"t": "MeetMe++", "s": "meetme", "c": "Tweaks", "b": "Zeno", "i": "img/meetme.png"}, {"t": "Tracker++", "s": "tracker", "c": "Tweaks", "b": "Zeno", "i": "img/tracker.png"}, {"t": "Pikashow++", "s": "pikashow", "c": "Tweaks", "b": "Zeno", "i": "img/PikaShow.png"}, {"t": "Switch Emulator", "s": "switch-emulator", "c": "Emulators", "b": "Zeno", "i": "img/SwitchEmulator.png"}, {"t": "Apex Legends", "s": "apex-legends", "c": "Games", "b": "Zeno", "i": "img/ApexLegends.png"}, {"t": "Nu Carnival++", "s": "nu-carnival", "c": "Games", "b": "Zeno", "i": "img/NUCarnival.png"}, {"t": "Cuphead", "s": "cuphead", "c": "Games", "b": "Zeno", "i": "img/CupHead.png"}, {"t": "CarX Street++", "s": "carx-street", "c": "Games", "b": "Zeno", "i": "img/CarX.png"}, {"t": "Valorant", "s": "valorant", "c": "Games", "b": "Zeno", "i": "img/Valorant.png"}];

  // Normalization: Lowercase, strip accents/diacritics, strip punctuation
  function normalize(str) {
    if (!str) return '';
    return str.toString().toLowerCase()
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  // Levenshtein edit distance
  function levenshtein(a, b) {
    var m = a.length, n = b.length;
    if (!m) return n;
    if (!n) return m;
    var d = [];
    for (var i = 0; i <= m; i++) d[i] = [i];
    for (var j = 0; j <= n; j++) d[0][j] = j;
    for (var i = 1; i <= m; i++) {
      for (var j = 1; j <= n; j++) {
        var cost = a[i - 1] === b[j - 1] ? 0 : 1;
        d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
      }
    }
    return d[m][n];
  }

  function isSubsequence(sub, str) {
    var i = 0, j = 0;
    while (i < sub.length && j < str.length) {
      if (sub[i] === str[j]) i++;
      j++;
    }
    return i === sub.length;
  }

  // Score match between query and app item (higher is better, 0 = no match)
  function scoreMatch(rawQuery, item) {
    var q = normalize(rawQuery);
    if (!q) return 0;
    var title = normalize(item.t || item.title || '');
    var cat = normalize(item.c || item.category || '');
    var by = normalize(item.b || item.by || '');
    var qNoSpace = q.replace(/\s+/g, '');
    var tNoSpace = title.replace(/\s+/g, '');

    // 1. Exact matches
    if (title === q) return 1000;
    if (tNoSpace === qNoSpace) return 950;
    if (title.startsWith(q)) return 800 + Math.round((q.length / title.length) * 50);

    var words = title.split(' ');
    var qWords = q.split(' ');

    // 2. Word starts with or equals
    for (var i = 0; i < words.length; i++) {
      if (words[i] === q) return 750;
      if (words[i].startsWith(q)) return 650;
    }

    // 3. Acronym match (e.g. "cod" -> Call of Duty, "gta" -> Grand Theft Auto)
    var acronym = words.map(function(w) { return w[0]; }).join('');
    if (acronym.length >= 2 && (acronym === q || acronym.startsWith(q))) return 600;

    // 4. Substring in title or unspaced
    if (title.indexOf(q) !== -1) return 550;
    if (tNoSpace.indexOf(qNoSpace) !== -1) return 500;

    // 5. Multi-word search (all query words present in title)
    if (qWords.length > 1) {
      var allFound = qWords.every(function(qw) {
        return words.some(function(w) {
          return w.startsWith(qw) || w.indexOf(qw) !== -1;
        });
      });
      if (allFound) return 480;
    }

    // 6. Typo-tolerance / Levenshtein on individual words
    var bestWordDist = 999;
    for (var i = 0; i < words.length; i++) {
      var w = words[i];
      if (Math.abs(w.length - q.length) <= 2) {
        var d = levenshtein(q, w);
        if (d < bestWordDist) bestWordDist = d;
      }
    }
    if (q.length >= 4 && bestWordDist <= 1) return 420 - bestWordDist * 40;
    if (q.length >= 7 && bestWordDist <= 2) return 380 - bestWordDist * 30;

    // 7. Multi-word typo tolerance
    if (qWords.length > 1) {
      var matchedCount = 0;
      for (var i = 0; i < qWords.length; i++) {
        var qw = qWords[i];
        var wordMatched = words.some(function(w) {
          return w.indexOf(qw) !== -1 || (qw.length >= 4 && levenshtein(qw, w) <= 1);
        });
        if (wordMatched) matchedCount++;
      }
      if (matchedCount === qWords.length) return 460;
    }

    // 8. Sliding-window typo match for continuous/compound words (e.g. "tocaword", "valorent")
    if (qNoSpace.length >= 4 && tNoSpace.length >= qNoSpace.length) {
      var minSubDist = 999;
      for (var i = 0; i <= tNoSpace.length - qNoSpace.length; i++) {
        var sub = tNoSpace.substring(i, i + qNoSpace.length);
        var d = levenshtein(qNoSpace, sub);
        if (d < minSubDist) minSubDist = d;
      }
      if (qNoSpace.length <= 5 && minSubDist <= 1) return 390 - minSubDist * 40;
      if (qNoSpace.length > 5 && minSubDist <= 2) return 370 - minSubDist * 30;
    }

    // 9. Full-string edit distance
    if (q.length >= 5) {
      var fullDist = levenshtein(qNoSpace, tNoSpace);
      if (fullDist <= 2) return 360 - fullDist * 30;
    }

    // 10. Subsequence fuzzy match (e.g. "mnecrft" in "minecraft")
    if (q.length >= 3 && isSubsequence(qNoSpace, tNoSpace)) {
      return 220;
    }

    // 11. Category or developer match
    if (cat.indexOf(q) !== -1 || by.indexOf(q) !== -1) return 150;

    return 0;
  }

  // DOM Initialization
  function initSearch() {
    var searchInput = document.getElementById('search-input');
    if (!searchInput) return;

    var isSubPage = window.location.pathname.indexOf('/app/') !== -1;
    var isCatalogPage = !isSubPage && document.querySelector('.app-element-row') !== null;
    var baseAppPath = isSubPage ? '' : 'app/';
    var baseImgPath = isSubPage ? '../' : '';

    // Create clear button icon
    var wrapper = searchInput.closest('.search-input-wrapper');
    var clearIcon = null;
    if (wrapper) {
      clearIcon = document.createElement('span');
      clearIcon.className = 'material-icons-two-tone search-clear-icon';
      clearIcon.textContent = 'cancel';
      clearIcon.title = 'Clear search';
      wrapper.appendChild(clearIcon);

      clearIcon.addEventListener('click', function () {
        searchInput.value = '';
        clearIcon.style.display = 'none';
        searchInput.focus();
        if (isCatalogPage) {
          resetCatalog();
        } else {
          hideDropdown();
        }
      });
    }

    // --- MODE 1: CATALOG PAGE (GRID FILTERING & SORTING) ---
    if (isCatalogPage) {
      var rows = Array.from(document.querySelectorAll('.app-element-row'));
      var gridContainer = rows.length > 0 ? rows[0].parentNode : null;
      var titleWrapper = document.querySelector('.app-elements-title-wrapper span, .app-elements-title-wrapper');
      var originalCountText = titleWrapper ? titleWrapper.textContent : '335 Apps Available';

      // Index cards in memory
      var cardIndex = rows.map(function (row, idx) {
        var titleElem = row.querySelector('h3, h4, .aer-title');
        var title = titleElem ? titleElem.textContent.trim() : '';
        var byElem = row.querySelector('.aer-developer, .by');
        var by = byElem ? byElem.textContent.trim() : '';
        var cls = row.className || '';
        return {
          elem: row,
          title: title,
          by: by,
          classes: cls,
          initialIndex: idx
        };
      });

      // Create "No Results" element if not present
      var noResultsDiv = document.getElementById('search-no-results');
      if (!noResultsDiv && gridContainer) {
        noResultsDiv = document.createElement('div');
        noResultsDiv.id = 'search-no-results';
        noResultsDiv.className = 'search-no-results';
        noResultsDiv.style.display = 'none';
        noResultsDiv.innerHTML = '<span class="material-icons-two-tone">sentiment_dissatisfied</span>' +
          '<h3>No applications found</h3>' +
          '<p>We couldn\'t find any applications matching your search. Check the spelling or try another keyword.</p>' +
          '<button type="button" class="search-clear-btn">Clear Search</button>';
        gridContainer.appendChild(noResultsDiv);

        var resetBtn = noResultsDiv.querySelector('.search-clear-btn');
        if (resetBtn) {
          resetBtn.addEventListener('click', function () {
            searchInput.value = '';
            if (clearIcon) clearIcon.style.display = 'none';
            resetCatalog();
            searchInput.focus();
          });
        }
      }

      function resetCatalog() {
        if (noResultsDiv) noResultsDiv.style.display = 'none';
        cardIndex.forEach(function (c) {
          c.elem.style.display = '';
          c.elem.classList.remove('search-hidden');
        });
        // Restore initial DOM order
        cardIndex.sort(function (a, b) { return a.initialIndex - b.initialIndex; }).forEach(function (c) {
          gridContainer.appendChild(c.elem);
        });
        if (titleWrapper) titleWrapper.textContent = originalCountText;
        // Trigger lazyload on visible
        if (window.jQuery && typeof window.jQuery.fn.lazyload === 'function') {
          window.jQuery('.lazyload').lazyload({ effect: 'fadeIn' });
        }
      }

      function filterCatalog(query) {
        var q = query.trim();
        if (!q) {
          resetCatalog();
          return;
        }

        if (clearIcon) clearIcon.style.display = 'block';

        // Score each card
        var scored = [];
        cardIndex.forEach(function (c) {
          var score = scoreMatch(q, { t: c.title, b: c.by });
          scored.push({ card: c, score: score });
        });

        var matched = scored.filter(function (s) { return s.score > 0; });
        matched.sort(function (a, b) { return b.score - a.score; });

        if (matched.length === 0) {
          // Hide all
          cardIndex.forEach(function (c) { c.elem.style.display = 'none'; });
          if (noResultsDiv) {
            noResultsDiv.style.display = 'block';
            var pTag = noResultsDiv.querySelector('p');
            if (pTag) {
              pTag.innerHTML = 'We couldn\'t find any applications matching "<strong>' +
                q.replace(/</g, '&lt;').replace(/>/g, '&gt;') + '</strong>". Check the spelling or try another keyword.';
            }
          }
          if (titleWrapper) titleWrapper.textContent = 'No Apps Found';
        } else {
          if (noResultsDiv) noResultsDiv.style.display = 'none';
          // Hide non-matching
          scored.forEach(function (s) {
            if (s.score === 0) {
              s.card.elem.style.display = 'none';
            } else {
              s.card.elem.style.display = '';
              // Force image load if lazyloaded
              var img = s.card.elem.querySelector('img.lazyload, img');
              if (img && img.getAttribute('data-original')) {
                img.setAttribute('src', img.getAttribute('data-original'));
                img.classList.remove('lazyload');
              }
            }
          });
          // Re-order container by score
          matched.forEach(function (s) {
            gridContainer.appendChild(s.card.elem);
          });
          if (titleWrapper) {
            titleWrapper.textContent = matched.length + ' App' + (matched.length === 1 ? '' : 's') + ' Found';
          }
        }
      }

      // Listen on input
      searchInput.addEventListener('input', function () {
        filterCatalog(this.value);
      });
      searchInput.addEventListener('keyup', function (e) {
        if (e.key === 'Escape') {
          this.value = '';
          if (clearIcon) clearIcon.style.display = 'none';
          resetCatalog();
        }
      });

      // Handle URL query string (e.g. ?q=valorant)
      var urlParams = new URLSearchParams(window.location.search);
      var queryParam = urlParams.get('q') || urlParams.get('search');
      if (queryParam) {
        searchInput.value = queryParam;
        filterCatalog(queryParam);
      }
    }

    // --- MODE 2: AUTOCOMPLETE DROPDOWN (FOR PRODUCT & SUB-PAGES) ---
    var dropdown = document.createElement('div');
    dropdown.className = 'search-suggestions-dropdown';
    if (wrapper) {
      wrapper.appendChild(dropdown);
    }

    function hideDropdown() {
      dropdown.style.display = 'none';
      dropdown.innerHTML = '';
    }

    function showDropdown(results, currentQuery) {
      dropdown.innerHTML = '';
      if (!results || results.length === 0) {
        dropdown.innerHTML = '<div style="padding:15px;text-align:center;color:#64748b;font-size:0.9em;">No matching applications found</div>';
        dropdown.style.display = 'block';
        return;
      }

      results.slice(0, 8).forEach(function (app) {
        var item = document.createElement('a');
        item.className = 'search-suggestion-item';
        item.href = (isSubPage ? '' : 'app/') + app.s + '.html';

        var imgUrl = (isSubPage ? '../' : '') + (app.i || 'favicon.ico');
        item.innerHTML = '<img class="search-suggestion-img" src="' + imgUrl + '" alt="' + app.t.replace(/"/g, '') + ' Icon" onerror="this.src=\'/favicon.ico\'">' +
          '<div class="search-suggestion-info">' +
            '<div class="search-suggestion-title">' + app.t + '</div>' +
            '<div class="search-suggestion-meta">' +
              '<span class="badge">' + app.c + '</span>' +
              '<span>By: ' + app.b + '</span>' +
            '</div>' +
          '</div>';

        item.addEventListener('click', function () {
          hideDropdown();
        });
        dropdown.appendChild(item);
      });

      dropdown.style.display = 'block';
    }

    if (!isCatalogPage) {
      searchInput.addEventListener('input', function () {
        var q = this.value.trim();
        if (!q) {
          hideDropdown();
          if (clearIcon) clearIcon.style.display = 'none';
          return;
        }
        if (clearIcon) clearIcon.style.display = 'block';

        var scored = [];
        APPS.forEach(function (app) {
          var score = scoreMatch(q, app);
          if (score > 0) scored.push({ app: app, score: score });
        });
        scored.sort(function (a, b) { return b.score - a.score; });
        showDropdown(scored.map(function (s) { return s.app; }), q);
      });

      searchInput.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') {
          e.preventDefault();
          var q = this.value.trim();
          if (q) {
            window.location.href = (isSubPage ? '../' : '') + '?q=' + encodeURIComponent(q);
          }
        } else if (e.key === 'Escape') {
          hideDropdown();
        }
      });

      document.addEventListener('click', function (e) {
        if (wrapper && !wrapper.contains(e.target)) {
          hideDropdown();
        }
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSearch);
  } else {
    initSearch();
  }
})();
