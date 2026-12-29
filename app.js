'use strict';

// ---------- string table (EN + SV) — every UI string routes through t(), none hardcoded in markup ----------
const STRINGS = {
  en: {
    nav_deck: 'Deck', nav_favorites: 'Favorites', nav_pantry: 'At home', nav_settings: 'Settings',
    nav_label: 'Main navigation',
    wheel_entry: 'Pick for me', wheel_title: 'Pick for me', wheel_back: 'Back',
    wheel_sound_on: 'Sound on', wheel_sound_off: 'Sound off',
    wheel_intro: 'How are you feeling?', wheel_choose: 'Choose a mood to build your wheel.',
    wheel_spin: 'Spin', wheel_respin: 'Re-spin', wheel_result: 'Your order',
    wheel_first: 'First', wheel_under: 'Under the pointer', wheel_turning: 'Spinning', wheel_landed: 'It landed on',
    wheel_pick_below: 'Choose a mood', wheel_change: 'Change mood', wheel_recipe: 'Show recipe',
    wheel_loading: 'Preparing the wheel...', wheel_error: "Couldn't load the wheel. Reload to try again.",
    wheel_spinning: 'The wheel is spinning', wheel_ready: 'Wheel ready to spin',
    deck_empty: 'No drinks yet. Deal the deck once drinks.json ships.',
    deck_loading: 'Dealing the deck...',
    deck_error: "Couldn't load the deck. Reload to try again.",
    deck_title: 'Cocktail deck',
    deck_no_matches: 'No drinks match those filters. Try another combination.',
    filters_label: 'Filter drinks',
    favorites_title: 'Favorites',
    favorites_empty: 'Nothing saved yet. Swipe right on a drink to save it here.', favorites_to_deck: 'Go to the deck',
    search_entry: 'Search', search_title: 'Search',
    search_placeholder: 'Search name or ingredient',
    search_empty: 'No drinks match that search.',
    search_intro: 'Find a drink by name or ingredient.',
    fav_back: 'Back',
    fav_unfavorite: 'Remove favorite',
    fav_add: 'Save',
    missing_prefix: 'Missing: ', missing_many: 'Missing 3+', missing_tag: 'Missing',
    recipe_title: 'Recipe', ingredients_title: 'Ingredients', method_title: 'Method',
    ingredient_check_hint: 'Check off ingredients as you mix.',
    check_ingredient: 'Check off', copy_recipe: 'Copy recipe',
    copied: 'Copied!', copy_failed: 'Could not copy', servings_copy: 'servings', source_label: 'Source',
    pantry_title: 'At home',
    pantry_empty: 'No ingredients are used by the current drinks.',
    pantry_intro: 'Tick what you have. Optional garnishes never block a match.',
    pantry_group_spirits: 'Spirits', pantry_group_liqueurs: 'Liqueurs',
    pantry_group_fresh: 'Fresh & mixers', pantry_group_pantry: 'Pantry staples',
    pantry_almost_title: 'Almost there', pantry_almost_all: 'Show all', pantry_almost_fewer: 'Show fewer',
    pantry_search: 'Search ingredient or product', pantry_search_empty: 'No ingredient matches that search.',
    pantry_count_one: 'You can mix 1 drink', pantry_count_many: 'You can mix {n} drinks',
    home_add: '+ Add', home_add_title: 'Add', home_all: 'Browse all ingredients', home_bar: 'Bar cabinet', home_other: 'Other ingredients',
    home_empty: 'Nothing here yet. Search below and add what you have at home.',
    home_start: 'What do you have at home?', home_start_lead: 'Tap what you have to see what you can mix.', home_can: 'You can mix these',
    home_gives: 'Also covers: ', home_from: 'From Flaskor: ', home_more: 'and {n} more', home_own: 'Also added by you', home_remove: 'Remove',
    swap_with: 'swap: {name}', swap_note: 'Swap: {by} instead of {name}.', via: 'via {name}',
    flaskor_lead: 'Optional: keep your bottles in Flaskor and they count as ingredients here. It needs an account in both apps, and nothing is linked by email address.',
    flaskor_login: 'Sign in under Settings first', flaskor_how: 'In Flaskor, open Account and choose Link Sipdeck.',
    flaskor_open: 'Open Flaskor', flaskor_code: 'Link code from Flaskor', flaskor_link: 'Link',
    flaskor_confirm: 'Link the Flaskor household to {email}? Sipdeck then sees which bottles you have, never prices or notes.',
    flaskor_household: 'Linked household: {name}', flaskor_updated: 'Updated {time}', flaskor_loading: 'Fetching from Flaskor...',
    flaskor_stale: 'Could not reach Flaskor. Showing what was fetched {time}.', flaskor_failed: 'Could not reach Flaskor. Try again.',
    flaskor_refresh: 'Update', flaskor_unlink: 'Disconnect',
    flaskor_revoked: 'The link to Flaskor is gone. What you added yourself is untouched.',
    flaskor_bad_code: 'That code is no longer valid. Create a new one in Flaskor.',
    flaskor_review: 'Needs your choice · {n}', flaskor_all: 'All bottles from Flaskor · {n}',
    flaskor_choose: 'Choose ingredient', flaskor_auto: 'Back to the reviewed match', flaskor_nothing: 'Gives no ingredient',
    shop_title: 'Shopping help', shop_lead: 'What your favorites are missing. Whatever opens the most drinks comes first.',
    shop_opens: 'Opens {names}', shop_needs_one: 'One of several missing for 1 favorite', shop_needs: 'One of several missing for {n} favorites',
    shop_country: 'Where you shop', shop_none: 'Not set', shop_se: 'Sweden', shop_pick: 'Choose product',
    shop_best: 'Best next bottle', shop_best_many: 'Opens {n} drinks, such as {names}',
    with_title: 'Drinks with {name}', with_choose: 'Sipdeck cannot tell which ingredient this bottle is. Choose one:',
    with_unknown: 'Sipdeck does not know which ingredient this bottle is.', with_none: 'No drink uses that ingredient.', with_can: 'You have the ingredients',
    settings_sync: 'Sync between devices',
    settings_title: 'Settings',
    settings_lang: 'Language', settings_unit: 'Unit',
    language_en: 'English', language_sv: 'Swedish',
    settings_filter_base: 'Base spirit',
    settings_filter_base_none: 'Any',
    settings_wheel_title: 'Spinning wheel',
    settings_wheel_favorites_only: 'Only favorite drinks',
    settings_wheel_extras: 'Also in the wheel',
    wheel_extra_wine: 'Wine & bubbly',
    settings_wheel_labels: 'Show names in the wheel sectors',
    wheel_cat_beer_cider: 'Beer & cider', wheel_cat_wine: 'Wine', wheel_cat_shot: 'Shots',
    wheel_cat_cocktail: 'Cocktail', wheel_cat_water: 'Water', wheel_cat_red_bull: 'Red Bull', wheel_cat_bottle: 'Bottle',
    base_gin: 'Gin', base_vodka: 'Vodka', base_rum: 'Rum', base_tequila: 'Tequila',
    base_whiskey: 'Whiskey', base_brandy: 'Brandy', base_other: 'Other / none',
    yes: 'Yes', no: 'No',
    type_sour: 'Sour', type_highball: 'Highball', type_aromatic: 'Aromatic',
    type_spirit_forward: 'Spirit-forward', type_contemporary: 'Contemporary',
    servings: 'Servings',
    servings_decrease: 'Decrease servings', servings_increase: 'Increase servings',
    unit_dash: 'dash', unit_barspoon: 'barspoon', unit_teaspoon: 'tsp', unit_drop: 'drop',
    unit_piece: 'pc', unit_leaf: 'leaf', unit_slice: 'slice', unit_garnish: 'garnish',
    unit_splash: 'splash', unit_top: 'top up', unit_gram: 'g',
    account_title: 'Account', account_hint: 'Sign in to sync favorites and pantry across devices.',
    account_google: 'Sign in with Google', account_signed_in_as: 'Signed in as',
    account_signout: 'Sign out', account_delete: 'Delete account',
    account_delete_confirm: 'Delete your account and all synced data? This cannot be undone.',
    account_email: 'Email', account_password: 'Password', account_login: 'Log in',
    account_register: 'Create account', account_forgot: 'Forgot password?',
    account_forgot_sent: 'Password reset email sent.',
    account_link_google: 'Link Google sign-in', account_create_password: 'Create password',
    account_share_hint: 'Your partner can then sign in with this email and password too.',
    account_legal: 'Privacy, storage & terms',
    account_delete_title: 'Delete account?', account_cancel: 'Cancel',
    account_forgot_title: 'Reset password', account_forgot_send: 'Send reset link',
    account_forgot_hint: "Enter your email and we'll send a link for choosing a new password.",
    auth_wrong_password: 'Wrong email or password.', auth_invalid_credential: 'Wrong email or password.',
    auth_user_not_found: 'No account uses that email. Create one instead.',
    auth_email_already_in_use: 'That email already has an account. Log in instead.',
    auth_invalid_email: "That doesn't look like an email address.",
    auth_too_many_requests: 'Too many attempts. Wait a moment and try again.',
    auth_requires_recent_login: 'Sign out and sign in again before deleting your account.',
    auth_generic: 'Something went wrong. Try again.',
    deck_skip: '‹ Skip', deck_save: 'Save ›', flip_hint: 'Tap for recipe',
    swipe_save: 'Save', swipe_skip: 'Skip', toast_saved: 'Saved', toast_removed: 'Removed', undo: 'Undo',
    chip_all: 'All', chip_matches: 'Matches', chip_bar: 'Bar-servable', chip_alcohol_free: 'Alcohol-free', chip_punch: 'Punch', chip_makeable: 'Can make', chip_base: 'Base',
    serving_one: 'glass', serving_many: 'glasses',
    glass_coupe: 'coupe', glass_highball: 'highball glass', glass_rocks: 'rocks glass', glass_martini: 'martini glass',
    glass_goblet: 'goblet', glass_irish_coffee: 'Irish coffee glass', glass_margarita: 'margarita glass',
    glass_julep: 'julep cup', glass_hurricane: 'hurricane glass', glass_collins: 'Collins glass',
    glass_wine: 'wine glass', glass_flute: 'flute', glass_shot: 'shot glass',
    method_stirred: 'stirred', method_frozen: 'frozen', method_layered: 'layered',
    variants_one: '+1 variant', variants_many: '+{n} variants', variants_label: 'Variants',
    variant_without: 'Without: ',
    batch: 'Batch: {total} in all, {each} per glass', batch_top: ', before topping up',
    citrus: 'To buy: about {list}', citrus_lime: 'lime', citrus_limes: 'limes', citrus_lemon: 'lemon', citrus_lemons: 'lemons',
    variant_of: 'Variant of {name} · {n} in the family', search_tagged: 'Tagged: {tags}',
    custom_tag: 'Own', custom_title: 'My drinks', custom_new: '+ New drink', custom_new_title: 'New drink',
    custom_edit_title: 'Edit drink', custom_empty: 'Drinks you create end up here, in the deck and in search.',
    custom_name: 'Name', custom_glass: 'Glass and colour', custom_amount: 'Amount', custom_ingredient: 'Ingredient',
    custom_add_line: '+ Add ingredient', custom_remove_line: 'Remove ingredient',
    custom_source: 'Source or origin (optional)', custom_source_ph: 'Link or "My own creation"',
    custom_save: 'Save to My drinks', custom_edit: 'Edit', custom_delete: 'Delete',
    custom_need_line: 'Add at least one ingredient with an amount.',
    custom_limits: 'Fill in a name and a method. At most 25 ingredients, and 200 cl, 2,000 grams or 100 of anything else per line.', toast_deleted: 'Deleted',
    color_clear: 'Clear', color_citrus: 'Citrus yellow', color_red: 'Red', color_green: 'Green', color_amber: 'Amber', color_pink: 'Pink',
    suggest_title: 'Suggest to Sipdeck', suggest_login: 'Suggestions need an account, so you can follow what happens to yours.',
    suggest_login_link: 'Sign in under Settings', suggest_similar: 'Similar to something already here',
    suggest_shared: '{n} of {m} ingredients in common', suggest_kind: 'Suggest it',
    suggest_as_variant: 'As a variant', suggest_as_new: 'As a new drink',
    suggest_name: 'Display name if it is published (optional)',
    suggest_consent: 'I agree that Sipdeck may publish, edit and illustrate the recipe.',
    suggest_send: 'Send suggestion', suggest_hint: 'The status shows in My drinks: Sent → In review → Published',
    suggest_status_new: 'Sent', suggest_status_accepted: 'In review', suggest_status_published: 'Published',
    suggest_status_declined: 'Declined', suggest_in_deck: 'Now in the deck',
    suggest_limit: 'Five suggestions a day is the limit. Try again tomorrow.', suggest_failed: "Couldn't send the suggestion. Try again.",
  },
  sv: {
    wheel_entry: 'Välj åt mig', wheel_title: 'Välj åt mig', wheel_back: 'Tillbaka',
    wheel_sound_on: 'Ljud på', wheel_sound_off: 'Ljud av',
    wheel_intro: 'Hur känns det?', wheel_choose: 'Välj ett läge för att bygga hjulet.',
    wheel_spin: 'Snurra', wheel_respin: 'Snurra igen', wheel_result: 'Din beställning',
    wheel_first: 'Först', wheel_under: 'Under pekaren', wheel_turning: 'Snurrar', wheel_landed: 'Det blev',
    wheel_pick_below: 'Välj ett läge', wheel_change: 'Byt läge', wheel_recipe: 'Visa recept',
    wheel_loading: 'Förbereder hjulet...', wheel_error: 'Kunde inte ladda hjulet. Ladda om sidan för att försöka igen.',
    wheel_spinning: 'Hjulet snurrar', wheel_ready: 'Hjulet är redo att snurra',
    nav_deck: 'Kortlek', nav_favorites: 'Favoriter', nav_pantry: 'Hemma', nav_settings: 'Inställningar',
    nav_label: 'Huvudnavigering',
    deck_empty: 'Inga drinkar än. Kortleken delas ut när drinks.json finns.',
    deck_loading: 'Delar ut kortleken...',
    deck_error: 'Kunde inte ladda kortleken. Ladda om sidan för att försöka igen.',
    deck_title: 'Drinkkortlek',
    deck_no_matches: 'Inga drinkar matchar filtren. Prova en annan kombination.',
    filters_label: 'Filtrera drinkar',
    favorites_title: 'Favoriter',
    favorites_empty: 'Inget sparat än. Svep höger på en drink för att spara den här.', favorites_to_deck: 'Till kortleken',
    search_entry: 'Sök', search_title: 'Sök',
    search_placeholder: 'Sök namn eller ingrediens',
    search_empty: 'Inga drinkar matchar sökningen.',
    search_intro: 'Hitta en drink på namn eller ingrediens.',
    fav_back: 'Tillbaka',
    fav_unfavorite: 'Ta bort favorit',
    fav_add: 'Spara',
    missing_prefix: 'Saknar: ', missing_many: 'Saknar 3+', missing_tag: 'Saknas',
    recipe_title: 'Recept', ingredients_title: 'Ingredienser', method_title: 'Gör så här',
    ingredient_check_hint: 'Bocka av ingredienserna medan du blandar.',
    check_ingredient: 'Bocka av', copy_recipe: 'Kopiera receptet',
    copied: 'Kopierat!', copy_failed: 'Kunde inte kopiera', servings_copy: 'portioner', source_label: 'Källa',
    pantry_title: 'Hemma',
    pantry_empty: 'Inga ingredienser används av de aktuella drinkarna.',
    pantry_intro: 'Bocka av vad du har. Valfri garnering stoppar aldrig en träff.',
    pantry_group_spirits: 'Sprit', pantry_group_liqueurs: 'Likörer',
    pantry_group_fresh: 'Färskt och blanddryck', pantry_group_pantry: 'Skafferivaror',
    pantry_almost_title: 'Nästan klart', pantry_almost_all: 'Visa alla', pantry_almost_fewer: 'Visa färre',
    pantry_search: 'Sök ingrediens eller produkt', pantry_search_empty: 'Ingen ingrediens matchar sökningen.',
    pantry_count_one: 'Du kan blanda 1 drink', pantry_count_many: 'Du kan blanda {n} drinkar',
    home_add: '+ Lägg till', home_add_title: 'Lägg till', home_all: 'Bläddra bland alla ingredienser', home_bar: 'Barskåp', home_other: 'Övriga ingredienser',
    home_empty: 'Inget här än. Sök nedan och lägg till det du har hemma.',
    home_start: 'Vad har du hemma?', home_start_lead: 'Tryck på det du har, så ser du vad du kan blanda.', home_can: 'Det här kan du blanda',
    home_gives: 'Räcker även till: ', home_from: 'Från Flaskor: ', home_more: 'och {n} till', home_own: 'Även tillagd av dig', home_remove: 'Ta bort',
    swap_with: 'ersätt: {name}', swap_note: 'Ersättning: {by} i stället för {name}.', via: 'via {name}',
    flaskor_lead: 'Valfritt: håll reda på flaskorna i Flaskor, så räknas de som ingredienser här. Det kräver konto i båda apparna, och inget kopplas via e-postadress.',
    flaskor_login: 'Logga in under Inställningar först', flaskor_how: 'Öppna Konto i Flaskor och välj Koppla Sipdeck.',
    flaskor_open: 'Öppna Flaskor', flaskor_code: 'Kopplingskod från Flaskor', flaskor_link: 'Koppla',
    flaskor_confirm: 'Koppla Flaskor-hushållet till {email}? Sipdeck ser då vilka flaskor ni har, aldrig priser eller anteckningar.',
    flaskor_household: 'Kopplat hushåll: {name}', flaskor_updated: 'Uppdaterad {time}', flaskor_loading: 'Hämtar från Flaskor...',
    flaskor_stale: 'Kunde inte nå Flaskor. Visar det som hämtades {time}.', flaskor_failed: 'Kunde inte nå Flaskor. Försök igen.',
    flaskor_refresh: 'Uppdatera', flaskor_unlink: 'Koppla från',
    flaskor_revoked: 'Kopplingen till Flaskor är borta. Det du lagt till själv är orört.',
    flaskor_bad_code: 'Koden gäller inte längre. Skapa en ny i Flaskor.',
    flaskor_review: 'Behöver ditt val · {n}', flaskor_all: 'Alla flaskor från Flaskor · {n}',
    flaskor_choose: 'Välj ingrediens', flaskor_auto: 'Tillbaka till granskad matchning', flaskor_nothing: 'Ger ingen ingrediens',
    shop_title: 'Inköpshjälp', shop_lead: 'Det dina favoriter saknar. Det som öppnar flest drinkar står först.',
    shop_opens: 'Öppnar {names}', shop_needs_one: 'En av flera som saknas för 1 favorit', shop_needs: 'En av flera som saknas för {n} favoriter',
    shop_country: 'Inköpsland', shop_none: 'Inte valt', shop_se: 'Sverige', shop_pick: 'Välj produkt',
    shop_best: 'Bästa nästa flaska', shop_best_many: 'Öppnar {n} drinkar, bland annat {names}',
    with_title: 'Drinkar med {name}', with_choose: 'Sipdeck kan inte avgöra vilken ingrediens flaskan är. Välj en:',
    with_unknown: 'Sipdeck vet inte vilken ingrediens den här flaskan är.', with_none: 'Ingen drink använder den ingrediensen.', with_can: 'Du har ingredienserna',
    settings_sync: 'Synka mellan enheter',
    settings_title: 'Inställningar',
    settings_lang: 'Språk', settings_unit: 'Enhet',
    language_en: 'Engelska', language_sv: 'Svenska',
    settings_filter_base: 'Bas-sprit',
    settings_filter_base_none: 'Alla',
    settings_wheel_title: 'Snurrhjul',
    settings_wheel_favorites_only: 'Bara favoritdrinkar',
    settings_wheel_extras: 'Även i hjulet',
    wheel_extra_wine: 'Vin & bubbel',
    settings_wheel_labels: 'Visa namn i hjulets sektorer',
    wheel_cat_beer_cider: 'Öl & cider', wheel_cat_wine: 'Vin', wheel_cat_shot: 'Shots',
    wheel_cat_cocktail: 'Cocktail', wheel_cat_water: 'Vatten', wheel_cat_red_bull: 'Red Bull', wheel_cat_bottle: 'Flaska',
    base_gin: 'Gin', base_vodka: 'Vodka', base_rum: 'Rom', base_tequila: 'Tequila',
    base_whiskey: 'Whisky', base_brandy: 'Brandy', base_other: 'Annan / ingen',
    yes: 'Ja', no: 'Nej',
    type_sour: 'Sour', type_highball: 'Highball', type_aromatic: 'Aromatisk',
    type_spirit_forward: 'Spritdominerad', type_contemporary: 'Samtida',
    servings: 'Portioner',
    servings_decrease: 'Minska antal portioner', servings_increase: 'Öka antal portioner',
    unit_dash: 'stänk', unit_barspoon: 'barsked', unit_teaspoon: 'tsk', unit_drop: 'droppe',
    unit_piece: 'st', unit_leaf: 'blad', unit_slice: 'skiva', unit_garnish: 'garnering',
    unit_splash: 'skvätt', unit_top: 'toppa upp', unit_gram: 'g',
    account_title: 'Konto', account_hint: 'Logga in för att synka favoriter och skafferi mellan enheter.',
    account_google: 'Logga in med Google', account_signed_in_as: 'Inloggad som',
    account_signout: 'Logga ut', account_delete: 'Radera konto',
    account_delete_confirm: 'Radera ditt konto och all synkad data? Går inte att ångra.',
    account_email: 'E-post', account_password: 'Lösenord', account_login: 'Logga in',
    account_register: 'Skapa konto', account_forgot: 'Glömt lösenordet?',
    account_forgot_sent: 'Återställningsmejl skickat.',
    account_link_google: 'Koppla Google-inloggning', account_create_password: 'Skapa lösenord',
    account_share_hint: 'Din partner kan då också logga in med samma e-post och lösenord.',
    account_legal: 'Integritet, lokal lagring och villkor',
    account_delete_title: 'Radera kontot?', account_cancel: 'Avbryt',
    account_forgot_title: 'Återställ lösenord', account_forgot_send: 'Skicka återställningslänk',
    account_forgot_hint: 'Skriv din e-post så skickar vi en länk där du väljer ett nytt lösenord.',
    auth_wrong_password: 'Fel e-post eller lösenord.', auth_invalid_credential: 'Fel e-post eller lösenord.',
    auth_user_not_found: 'Inget konto använder den e-posten. Skapa ett i stället.',
    auth_email_already_in_use: 'E-posten har redan ett konto. Logga in i stället.',
    auth_invalid_email: 'Det ser inte ut som en e-postadress.',
    auth_too_many_requests: 'För många försök. Vänta en stund och försök igen.',
    auth_requires_recent_login: 'Logga ut och logga in igen innan du raderar kontot.',
    auth_generic: 'Något gick fel. Försök igen.',
    deck_skip: '‹ Hoppa över', deck_save: 'Spara ›', flip_hint: 'Tryck för recept',
    swipe_save: 'Spara', swipe_skip: 'Hoppa över', toast_saved: 'Sparad', toast_removed: 'Borttagen', undo: 'Ångra',
    chip_all: 'Alla', chip_matches: 'Träffar', chip_bar: 'Barserverbara', chip_alcohol_free: 'Alkoholfritt', chip_punch: 'Bål', chip_makeable: 'Kan blanda', chip_base: 'Bas',
    serving_one: 'glas', serving_many: 'glas',
    glass_coupe: 'coupeglas', glass_highball: 'highballglas', glass_rocks: 'rocksglas', glass_martini: 'martiniglas',
    glass_goblet: 'goblet', glass_irish_coffee: 'irish coffee-glas', glass_margarita: 'margaritaglas',
    glass_julep: 'julepbägare', glass_hurricane: 'hurricaneglas', glass_collins: 'collinsglas',
    glass_wine: 'vinglas', glass_flute: 'champagneglas', glass_shot: 'shotglas',
    method_stirred: 'rörd', method_frozen: 'frusen', method_layered: 'skiktad',
    variants_one: '+1 variant', variants_many: '+{n} varianter', variants_label: 'Varianter',
    variant_without: 'Utan: ',
    batch: 'Sats: {total} totalt, {each} per glas', batch_top: ', före toppning',
    citrus: 'Att köpa: ca {list}', citrus_lime: 'lime', citrus_limes: 'lime', citrus_lemon: 'citron', citrus_lemons: 'citroner',
    variant_of: 'Variant av {name} · {n} i familjen', search_tagged: 'Taggad: {tags}',
    custom_tag: 'Egen', custom_title: 'Mina drinkar', custom_new: '+ Ny drink', custom_new_title: 'Ny drink',
    custom_edit_title: 'Redigera drink', custom_empty: 'Drinkar du skapar hamnar här, i kortleken och i sökningen.',
    custom_name: 'Namn', custom_glass: 'Glas och färg', custom_amount: 'Mängd', custom_ingredient: 'Ingrediens',
    custom_add_line: '+ Lägg till ingrediens', custom_remove_line: 'Ta bort ingrediens',
    custom_source: 'Källa eller ursprung (valfritt)', custom_source_ph: 'Länk eller "Egen skapelse"',
    custom_save: 'Spara i Mina drinkar', custom_edit: 'Redigera', custom_delete: 'Radera',
    custom_need_line: 'Lägg till minst en ingrediens med mängd.',
    custom_limits: 'Fyll i namn och gör så här. Högst 25 ingredienser, och 200 cl, 2 000 gram eller 100 av annat per rad.', toast_deleted: 'Raderad',
    color_clear: 'Klar', color_citrus: 'Citrusgul', color_red: 'Röd', color_green: 'Grön', color_amber: 'Bärnsten', color_pink: 'Rosa',
    suggest_title: 'Föreslå till Sipdeck', suggest_login: 'Förslag kräver ett konto, så att du kan följa vad som händer med ditt.',
    suggest_login_link: 'Logga in under Inställningar', suggest_similar: 'Liknar något som redan finns',
    suggest_shared: '{n} av {m} ingredienser gemensamma', suggest_kind: 'Föreslå den',
    suggest_as_variant: 'Som variant', suggest_as_new: 'Som ny drink',
    suggest_name: 'Visningsnamn om den publiceras (valfritt)',
    suggest_consent: 'Jag godkänner att Sipdeck får publicera, redigera och illustrera receptet.',
    suggest_send: 'Skicka förslag', suggest_hint: 'Status syns i Mina drinkar: Skickad → Granskas → Publicerad',
    suggest_status_new: 'Skickad', suggest_status_accepted: 'Granskas', suggest_status_published: 'Publicerad',
    suggest_status_declined: 'Avböjd', suggest_in_deck: 'Nu i kortleken',
    suggest_limit: 'Max fem förslag per dygn. Försök igen i morgon.', suggest_failed: 'Kunde inte skicka förslaget. Försök igen.',
  },
};
function t(lang, key) { return (STRINGS[lang] && STRINGS[lang][key]) || STRINGS.en[key] || key; }

// ---------- pure functions (exported for test.js) ----------
const UNITS = ['cl', 'ml', 'oz'];

function detectLang(navLang) {
  return typeof navLang === 'string' && navLang.toLowerCase().indexOf('sv') === 0 ? 'sv' : 'en';
}

function defaultState(lang) {
  return {
    v: 1,
    favorites: [],
    pantry: [],
    settings: {
      lang: lang === 'sv' ? 'sv' : 'en',
      unit: 'cl',
      servings: 1,
      filters: { bar: false, alcoholFree: false, punch: false, base: null },
      wheelFavoritesOnly: false,
      wheelExtras: ['shot'],
      wheelLabels: false,
      seenFlipHint: false,
    },
    home: normalizeHome(),
  };
}

// At home (ADR 0001): `have` is what the person marked by hand, `seen` the old pantry list as last migrated
// (see bridgeHome), `flaskor` whether this account linked a Flaskor household, `picks` the person's own
// choice of ingredient per Flaskor product, `country` where they shop. Old clients drop this key; the
// Worker carries it forward on their writes.
function normalizeHome(raw) {
  const h = raw && typeof raw === 'object' ? raw : {}, picks = {};
  const list = v => Array.isArray(v) ? Array.from(new Set(v.filter(x => typeof x === 'string'))) : [];
  if (h.picks && typeof h.picks === 'object') Object.keys(h.picks).slice(0, 500)
    .forEach(key => { if (typeof h.picks[key] === 'string') picks[key] = h.picks[key]; });
  return { v: 1, have: list(h.have), seen: list(h.seen), flaskor: h.flaskor === true, picks, country: h.country === 'SE' ? 'SE' : '' };
}

// Beer and wine (with the bottle) are opt-in in the wheel, shots start on (owner 2026-09-25). Water and Red Bull stay.
const WHEEL_EXTRAS = ['beer-cider', 'wine', 'shot'];

function normalizeState(raw, lang) {
  const d = defaultState(lang);
  if (!raw || typeof raw !== 'object') return d;
  const rs = raw.settings && typeof raw.settings === 'object' ? raw.settings : {};
  const rf = rs.filters && typeof rs.filters === 'object' ? rs.filters : {};
  return {
    v: 1,
    favorites: Array.isArray(raw.favorites) ? raw.favorites.filter(x => typeof x === 'string') : [],
    pantry: Array.isArray(raw.pantry) ? raw.pantry.filter(x => typeof x === 'string') : [],
    settings: {
      lang: rs.lang === 'sv' || rs.lang === 'en' ? rs.lang : d.settings.lang,
      unit: UNITS.includes(rs.unit) ? rs.unit : 'cl',
      servings: Number.isInteger(rs.servings) && rs.servings >= 1 && rs.servings <= 100 ? rs.servings : 1,
      filters: {
        bar: rf.bar === true,
        alcoholFree: rf.alcoholFree === true,
        punch: rf.punch === true,
        base: typeof rf.base === 'string' && rf.base ? rf.base : null,
      },
      wheelFavoritesOnly: rs.wheelFavoritesOnly === true,
      wheelExtras: Array.isArray(rs.wheelExtras) ? rs.wheelExtras.filter(x => WHEEL_EXTRAS.includes(x)) : d.settings.wheelExtras,
      wheelLabels: rs.wheelLabels === true,
      seenFlipHint: rs.seenFlipHint === true,
    },
    home: normalizeHome(raw.home),
  };
}

function hid(hash, prefix) {
  if (typeof hash !== 'string' || hash.indexOf(prefix) !== 0) return null;
  const encoded = hash.slice(prefix.length);
  if (!encoded || encoded.includes('/')) return null;
  try { return decodeURIComponent(encoded); } catch (e) { return null; }
}
const favoriteIdFromHash = h => hid(h, '#/favoriter/');
const drinkIdFromHash = h => hid(h, '#/drink/');

// ---------- unit engine (BACKLOG 3) — canonical ml, linear scaling, bar rounding, display ----------
function scaleMl(ml, servings) { return ml * servings; }
const MAX_SERVINGS = 100;
function normalizeServingCount(value) {
  const count = Math.round(Number(value));
  return Number.isFinite(count) ? Math.max(1, Math.min(MAX_SERVINGS, count)) : 1;
}

function convert(ml, unit) {
  if (unit === 'cl') return ml / 10;
  if (unit === 'oz') return ml / 30;
  return ml; // ml passthrough
}

function roundForUnit(value, unit) {
  if (unit === 'oz') return Math.round(value * 4) / 4;
  if (unit === 'cl') return Math.round(value * 2) / 2;
  return Math.round(value / 5) * 5; // ml
}

function formatNumber(value, lang) {
  const locale = lang === 'sv' ? 'sv-SE' : 'en-US';
  return new Intl.NumberFormat(locale, { maximumFractionDigits: 2 }).format(value)
    .replace(/[  ]/g, ' '); // normalize Intl no-break thousands space to a plain space
}

const OZ_FRACTIONS = { 0.25: '¼', 0.5: '½', 0.75: '¾' };
function formatOz(value, lang) {
  const whole = Math.floor(value);
  const frac = Math.round((value - whole) * 100) / 100;
  const fracChar = OZ_FRACTIONS[frac] || '';
  if (!fracChar) return formatNumber(whole, lang);
  return whole === 0 ? fracChar : formatNumber(whole, lang) + fracChar;
}

function shuffle(arr, rng) {
  const a = arr.slice(), r = rng || Math.random;
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    const tmp = a[i]; a[i] = a[j]; a[j] = tmp;
  }
  return a;
}

// recency-only bias for a new shuffle: ids recently on top go last. Both groups keep their shuffled
// order, so a filter smaller than `recent` is still random; only the newest id never comes first.
function freshFirst(ids, recent) {
  const out = ids.filter(id => !recent.includes(id)).concat(ids.filter(id => recent.includes(id)));
  if (out.length > 1 && out[0] === recent[recent.length - 1]) out.push(out.shift());
  return out;
}

// the three tags most common among the saved drinks: what this person tends to like
function likedTags(drinks, favorites) {
  const counts = {};
  drinks.filter(d => favorites.includes(d.id)).forEach(d => (d.tags || []).forEach(tag => { counts[tag] = (counts[tag] || 0) + 1; }));
  return Object.keys(counts).sort((a, b) => counts[b] - counts[a]).slice(0, 3);
}
// every third card is the next one the person probably likes, the rest keep their shuffled order
function tasteThird(ids, likes) {
  const rest = ids.slice(), out = [];
  while (rest.length) out.push(rest.splice(out.length % 3 === 2 ? Math.max(rest.findIndex(likes), 0) : 0, 1)[0]);
  return out;
}

function advanceQueue(queue, saved) {
  const next = Array.isArray(queue) ? queue.slice() : [];
  if (!next.length) return next;
  const top = next.shift();
  if (!saved) next.push(top);
  return next;
}

function swipeDirectionForKey(key) {
  if (key === 'ArrowLeft') return -1;
  if (key === 'ArrowRight') return 1;
  return 0;
}

const BASE_FILTERS = ['gin', 'vodka', 'rum', 'tequila', 'whiskey', 'brandy', 'other'];

function matchesFilters(drink, filters) {
  const f = filters || {};
  if (f.bar && drink.bar !== true) return false;
  if (f.alcoholFree && !(drink.tags || []).includes('alcohol-free')) return false;
  if (f.punch && !(drink.tags || []).includes('punch')) return false;
  if (!f.base) return true;
  if (f.base === 'other') return !BASE_FILTERS.slice(0, -1).includes(drink.base);
  return drink.base === f.base;
}

// ---------- At home (ADR 0001 in the Flaskor repo): what a person has is not what a recipe asks for ----------
// drinks.json keeps the reviewed, directed relations on the requirement: `form` (only a preparation of
// something at home: mint leaves of mint), `madeFrom` (can also be prepared: lime juice from a lime, never
// the other way), `metBy` (a more specific product meets it: Cointreau for triple sec, never the other way)
// and `swap` (a labelled replacement that is shown, never counted as having the ingredient).
const asSet = list => list instanceof Set ? list : new Set(Array.isArray(list) ? list : []);
function coverage(ings, have, id) {
  const ing = (ings && ings[id]) || {};
  if (ing.form) return have.has(ing.form) ? { how: 'made', by: ing.form } : null;
  if (have.has(id)) return { how: 'own', by: id };
  const made = (ing.madeFrom || []).find(x => have.has(x));
  if (made) return { how: 'made', by: made };
  const met = (ing.metBy || []).find(x => have.has(x));
  return met ? { how: 'met', by: met } : null;
}
function swapFor(ings, have, id) {
  return (((ings && ings[id]) || {}).swap || []).find(s => have.has(s.id)) || null;
}

function canMake(drink, pantry, ings) {
  return Array.isArray(drink.ingredients) && !missingIngredients(drink, pantry, ings).length;
}

function filterDrinks(drinks, filters, pantry, ings) {
  const have = pantry ? asSet(pantry) : null;
  return (Array.isArray(drinks) ? drinks : [])
    .filter(drink => matchesFilters(drink, filters) && (!have || canMake(drink, have, ings)));
}

// F1: a family (drinks.json `families`) is one card in the deck and one outcome on the wheel
const familyKey = drink => drink.family || drink.id;
function groupFamilies(drinks) {
  const groups = new Map();
  drinks.forEach(drink => groups.set(familyKey(drink), (groups.get(familyKey(drink)) || []).concat(drink)));
  return Array.from(groups.values());
}

// one id per family: the only member that passes the filters, else a saved member, else the primary
function deckCards(drinks, families, filters, pantry, favorites, ings) {
  const saved = new Set(favorites || []);
  return groupFamilies(filterDrinks(drinks, filters, pantry, ings)).map(group => {
    const family = families && families[group[0].family];
    const pick = group.length > 1 && (group.find(d => saved.has(d.id)) || group.find(d => family && d.id === family.primary));
    return (pick || group[0]).id;
  });
}

// a variant against its family's primary: the lines it leaves out
function variantDiff(drink, primary) {
  if (!primary || primary.id === drink.id) return { removed: [] };
  const own = new Set(drink.ingredients.map(line => line.id));
  return { removed: primary.ingredients.filter(line => !own.has(line.id)) };
}

function searchHaystack(drink, ingredientNames) {
  const label = drink.variantLabel ? [drink.variantLabel.en, drink.variantLabel.sv] : [];
  return [drink.name].concat(drink.aliases || [], label, ingredientNames || []).join(' ').toLowerCase();
}

function matchesSearch(haystack, query) {
  const q = (query || '').trim().toLowerCase();
  // "pina colada" finds Piña Colada, but å, ä and ö are letters of their own: "öl" must not find every cola
  return !q || haystack.includes(q) || fold(haystack).includes(/[åäö]/.test(q) ? q : fold(q));
}

function missingIngredients(drink, pantry, ings) {
  const have = asSet(pantry);
  return Array.isArray(drink.ingredients)
    ? drink.ingredients.filter(line => line.essential && !coverage(ings, have, line.id))
    : [];
}

// The old pantry list stays in the blob untouched and is the migration's input: whatever it gained or lost
// since it was last seen is applied to home.have. Running it twice changes nothing, and an old client that
// still edits the pantry keeps getting through.
function bridgeHome(state, ings) {
  const h = state.home, seen = new Set(h.seen), have = new Set(h.have);
  const item = id => (ings[id] && ings[id].form) || id, now = new Set(state.pantry.map(item));
  state.pantry.forEach(id => { if (!seen.has(id)) have.add(item(id)); });
  h.seen.forEach(id => { if (!now.has(item(id))) have.delete(item(id)); });
  h.have = Array.from(have);
  h.seen = state.pantry.slice();
  return state;
}

const fold = text => String(text || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const onShelf = ing => !!ing && (ing.shelf === 'bar' || ing.group === 'spirits' || ing.group === 'liqueurs');
const bottleKey = bottle => bottle.ref || 'fl:' + bottle.id;

// Which ingredient a bottle from Flaskor gives. The person's own choice first, then the reviewed product
// rules that name a product, then an ingredient named in full on the bottle, then the category rules.
// sure: false means the person has to choose (options may be empty); id: null with sure: true means the
// bottle gives no cocktail ingredient. Nothing is guessed from a partial name.
function classify(bottle, rules, ings, picks) {
  const key = bottleKey(bottle), pick = picks && picks[key];
  if (typeof pick === 'string') return { key, id: ings[pick] ? pick : null, sure: true, options: [], why: 'pick' };
  const words = text => ' ' + fold(text).replace(/[^a-z0-9]+/g, ' ').trim() + ' ';
  const name = words(bottle.name + ' ' + (bottle.producer || '')), cat = fold((bottle.category || '') + ' ' + (bottle.style || ''));
  const from = fold((bottle.country || '') + ' ' + (bottle.region || ''));
  const any = (list, text) => !list || list.some(x => text.includes(x));
  const match = r => (!r.name || r.name.some(alt => alt.split(' ').every(w => name.includes(w)))) && any(r.cat, cat) && any(r.from, from);
  let rule = (rules || []).find(r => r.name && match(r));
  if (!rule) {
    const own = words(bottle.name);
    const named = Object.keys(ings).filter(id => onShelf(ings[id]) && [ings[id].en, ings[id].sv].some(n => {
      const w = words(n);
      return w === own || (w.length >= 8 && name.includes(w));
    })).sort((a, b) => ings[b].sv.length - ings[a].sv.length)[0];
    rule = named ? { is: named } : (rules || []).find(r => !r.name && match(r));
  }
  if (!rule) return { key, id: null, sure: bottle.kind !== 'spirit', options: [], why: 'none' };
  if (Array.isArray(rule.is)) return { key, id: null, sure: false, options: rule.is.filter(id => ings[id]), why: 'rule' };
  return { key, id: rule.is && ings[rule.is] ? rule.is : null, sure: true, options: [], why: 'rule' };
}

// Every ingredient at home with where it comes from: the person's own mark and each Flaskor bottle that
// gives it. The two are never merged, so two gin bottles give gin until both are gone, and a hand-made
// mark outlives them.
function homeSources(home, bottles, rules, ings) {
  const out = new Map(), at = id => out.get(id) || out.set(id, { manual: false, bottles: [] }).get(id);
  home.have.forEach(id => { at(id).manual = true; });
  (bottles || []).forEach(bottle => {
    const c = classify(bottle, rules, ings, home.picks);
    if (c.id) at(c.id).bottles.push(bottle);
  });
  return out;
}

// what each ingredient at home is good for beyond itself, and what to buy for a missing requirement
function homeGives(ings) {
  const out = {};
  Object.keys(ings).forEach(id => [ings[id].form].concat(ings[id].madeFrom, ings[id].metBy).filter(Boolean)
    .forEach(by => (out[by] = out[by] || []).push(id)));
  return out;
}
// the bar cabinet purchase that adds the most cards, one per family as everywhere else, or null. A family that
// can be mixed already adds nothing: a variant of it is no reason to buy a bottle. Alcohol-free variants are not
// pushed on anyone (owner 2026-11-01), so a bottle that only gives those comes last.
function findNextBottle(drinks, families, pantry, favorites, ings) {
  const have = asSet(pantry), now = new Set(filterDrinks(drinks, {}, have, ings).map(familyKey));
  const rest = drinks.filter(d => !now.has(familyKey(d))), byId = new Map(rest.map(d => [d.id, d]));
  const strong = x => x.opens.filter(id => !(byId.get(id).family && matchesFilters(byId.get(id), { alcoholFree: true }))).length;
  return shopping(rest, have, ings).filter(x => x.opens.length && onShelf(ings[x.id]))
    .map(x => ({ id: x.id, opens: deckCards(rest, families, {}, new Set(have).add(x.id), favorites, ings) }))
    .sort((a, b) => strong(b) - strong(a) || b.opens.length - a.opens.length)[0] || null;
}
// the quick start At home: common bottles and mixers to tap, in the order they are shown
const QUICK_START = ['vodka', 'gin', 'white-rum', 'tequila-blanco', 'bourbon', 'cognac', 'triple-sec', 'campari', 'sweet-vermouth', 'dry-vermouth',
  'amaretto', 'coffee-liqueur', 'lemon', 'lime', 'mint', 'white-sugar', 'soda-water', 'tonic-water', 'cola', 'prosecco'];
const buyId = (ings, id) => (ings[id] && ings[id].form) || id;

// Shopping help: per thing to buy, the drinks it completes on its own (opens) and the ones it is one of
// several missing things for (needs). Uses the same matching as every other view.
function shopping(drinks, pantry, ings) {
  const out = {};
  drinks.forEach(drink => {
    const ids = Array.from(new Set(missingIngredients(drink, pantry, ings).map(line => buyId(ings, line.id))));
    ids.forEach(id => (out[id] = out[id] || { id, opens: [], needs: [] })[ids.length === 1 ? 'opens' : 'needs'].push(drink.id));
  });
  return Object.values(out).sort((a, b) => b.opens.length - a.opens.length || b.needs.length - a.needs.length || a.id.localeCompare(b.id));
}

// how many drinks use each ingredient; the pantry lists the most used first in every group
function ingredientCounts(drinks) {
  const counts = {};
  drinks.forEach(drink => new Set(drink.ingredients.map(line => line.id)).forEach(id => { counts[id] = (counts[id] || 0) + 1; }));
  return counts;
}

// Firebase auth codes the account UI names in its own words. Other Firebase codes get the generic
// line; errors without a code are the app's own (already worded) messages, so null keeps them.
const AUTH_ERRORS = ['wrong-password', 'invalid-credential', 'user-not-found', 'email-already-in-use', 'invalid-email', 'too-many-requests', 'requires-recent-login'];
function authErrorKey(err) {
  const code = err && typeof err.code === 'string' ? err.code.replace(/^auth\//, '') : '';
  return AUTH_ERRORS.includes(code) ? 'auth_' + code.replace(/-/g, '_') : code ? 'auth_generic' : null;
}

function mergeState(local, server) { // union pantry/favorites (never lose a logged-out edit); settings stay server-wins
  const union = (a, b) => Array.from(new Set([...a, ...b])), l = normalizeHome(local.home), s = normalizeHome(server.home);
  return {
    v: 1,
    favorites: union(server.favorites, local.favorites),
    pantry: union(server.pantry, local.pantry),
    settings: server.settings,
    // only hand-made marks are stored here, so this union can never bring back a Flaskor bottle. The link
    // and the choices belong to the account: what an earlier user left in this browser is not taken over.
    home: { v: 1, have: union(s.have, l.have), seen: union(s.seen, l.seen), flaskor: s.flaskor,
      picks: s.picks, country: s.country || l.country },
  };
}

function reconcileState(base, local, remote) {
  const changed = (before, here, there) =>
    JSON.stringify(here) !== JSON.stringify(before) ? here : there;
  const set = (before, here, there) => Array.from(new Set([...before, ...here, ...there]))
    .filter(item => here.includes(item) !== before.includes(item)
      ? here.includes(item) : there.includes(item));
  const b = normalizeHome(base.home), l = normalizeHome(local.home), r = normalizeHome(remote.home), picks = {};
  Object.keys(Object.assign({}, l.picks, r.picks)).forEach(key => {
    const pick = changed(b.picks[key], l.picks[key], r.picks[key]);
    if (typeof pick === 'string') picks[key] = pick;
  });
  const home = { v: 1, have: set(b.have, l.have, r.have), seen: set(b.seen, l.seen, r.seen),
    flaskor: changed(b.flaskor, l.flaskor, r.flaskor), picks, country: changed(b.country, l.country, r.country) };
  return {
    v: 1,
    favorites: set(base.favorites, local.favorites, remote.favorites),
    pantry: set(base.pantry, local.pantry, remote.pantry),
    settings: {
      lang: changed(base.settings.lang, local.settings.lang, remote.settings.lang),
      unit: changed(base.settings.unit, local.settings.unit, remote.settings.unit),
      servings: changed(base.settings.servings, local.settings.servings, remote.settings.servings),
      filters: {
        bar: changed(base.settings.filters.bar, local.settings.filters.bar, remote.settings.filters.bar),
        alcoholFree: changed(base.settings.filters.alcoholFree, local.settings.filters.alcoholFree, remote.settings.filters.alcoholFree),
        punch: changed(base.settings.filters.punch, local.settings.filters.punch, remote.settings.filters.punch),
        base: changed(base.settings.filters.base, local.settings.filters.base, remote.settings.filters.base),
      },
      wheelFavoritesOnly: changed(base.settings.wheelFavoritesOnly,
        local.settings.wheelFavoritesOnly, remote.settings.wheelFavoritesOnly),
      wheelExtras: set(base.settings.wheelExtras, local.settings.wheelExtras, remote.settings.wheelExtras),
      wheelLabels: changed(base.settings.wheelLabels, local.settings.wheelLabels, remote.settings.wheelLabels),
      seenFlipHint: local.settings.seenFlipHint || remote.settings.seenFlipHint,
    },
    home, // last, like normalizeState: the sync compares states as JSON text
  };
}

// A brand-new account (no server state) keeps this browser's settings, but never an earlier user's Flaskor link or picks.
function pulledState(local, serverState, base) {
  const lang = local.settings.lang, remote = normalizeState(serverState, lang);
  if (!serverState) return normalizeState(Object.assign(mergeState(local, remote), { settings: local.settings }), lang);
  return normalizeState(base ? reconcileState(base, local, remote) : mergeState(local, remote), lang);
}

// ---------- spinning wheel: pure catalog, weighting and geometry ----------
function wheelRng(rng) {
  const n = Number((rng || Math.random)());
  return Number.isFinite(n) ? Math.max(0, Math.min(0.999999999, n)) : 0;
}

function weightedSampleUnique(items, count, weightFn, rng) {
  const pool = (Array.isArray(items) ? items : []).slice();
  const picked = [];
  while (pool.length && picked.length < count) {
    const weights = pool.map(item => Math.max(0, Number(weightFn(item)) || 0));
    const total = weights.reduce((sum, weight) => sum + weight, 0);
    if (total <= 0) break;
    let target = wheelRng(rng) * total;
    let index = weights.length - 1;
    for (let i = 0; i < weights.length; i++) {
      target -= weights[i];
      if (target < 0) { index = i; break; }
    }
    picked.push(pool.splice(index, 1)[0]);
  }
  return picked;
}

function wheelCocktailWeight(drink, mood) {
  if (!drink || drink.bar !== true) return 0;
  const strong = Array.isArray(drink.tags) && drink.tags.includes('strong');
  return strong ? Number(mood && mood.strongWeight) || 0 : 1;
}

function wheelDrinkName(drink) {
  if (!drink) return { en: '', sv: '' };
  if (typeof drink.name === 'string') return { en: drink.name, sv: drink.name };
  return { en: drink.name.en || drink.name.sv || drink.id, sv: drink.name.sv || drink.name.en || drink.id };
}

function wheelExcludedOutcomes(wheel, extras) {
  const on = new Set((extras || []).concat((extras || []).includes('wine') ? ['bottle'] : []));
  return Object.keys((wheel && wheel.outcomes) || {}).filter(id =>
    ['beer-cider', 'wine', 'bottle', 'shot'].includes(wheel.outcomes[id].category) && !on.has(wheel.outcomes[id].category));
}

function buildSpinLineup(wheel, moodId, drinks, rng, prefs) {
  if (!wheel || !Array.isArray(wheel.moods) || !wheel.outcomes) return [];
  const mood = wheel.moods.find(item => item.id === moodId);
  if (!mood || !Array.isArray(mood.slots) || mood.slots.length !== 12) return [];
  const options = prefs || {};
  const excluded = new Set(Array.isArray(options.excludedOutcomes) ? options.excludedOutcomes : []);
  const wantBottle = moodId === 'fresh' && mood.slots.includes('flex') && wheelRng(rng) < 1 / 3;

  const categoryPools = {};
  const categoryIndexes = {};
  const artIndexes = {};
  Object.keys(wheel.outcomes).forEach(id => {
    if (excluded.has(id)) return;
    const outcome = wheel.outcomes[id];
    (categoryPools[outcome.category] || (categoryPools[outcome.category] = [])).push(id);
  });
  Object.keys(categoryPools).forEach(category => {
    categoryPools[category] = shuffle(categoryPools[category], rng);
    categoryIndexes[category] = 0;
  });
  const useBottle = wantBottle && !!(categoryPools.bottle && categoryPools.bottle.length);
  // a slot whose whole category got excluded falls back to a cocktail instead of breaking the lineup
  const deadCategorySlots = mood.slots
    .filter(slot => slot !== 'cocktail' && slot !== 'flex' && !(categoryPools[slot] && categoryPools[slot].length))
    .length;

  const cocktailCount = mood.slots.filter(slot => slot === 'cocktail').length +
    (mood.slots.includes('flex') && !useBottle ? 1 : 0) + deadCategorySlots;
  const favSet = new Set(options.favoritesOnly && Array.isArray(options.favorites) ? options.favorites : []);
  // F1: one entry per family, a saved member first, so variants never crowd the wheel
  const cocktailPool = groupFamilies((Array.isArray(drinks) ? drinks : [])
    .filter(drink => wheelCocktailWeight(drink, mood) > 0)).map(group => {
    const saved = group.filter(drink => favSet.has(drink.id)), from = saved.length ? saved : group;
    return from.length > 1 ? from[Math.floor(wheelRng(rng) * from.length)] : from[0];
  });
  let primaryPool = cocktailPool;
  if (options.favoritesOnly) {
    const favPool = cocktailPool.filter(drink => favSet.has(drink.id));
    if (favPool.length) primaryPool = favPool;
  }
  let cocktailPicks = weightedSampleUnique(
    primaryPool, cocktailCount, drink => wheelCocktailWeight(drink, mood), rng);
  if (primaryPool !== cocktailPool && cocktailPicks.length < cocktailCount) {
    // favorites ran out before filling every cocktail slot: top up from the full catalog, no repeats
    const pickedIds = new Set(cocktailPicks.map(drink => drink.id));
    const remainder = cocktailPool.filter(drink => !pickedIds.has(drink.id));
    cocktailPicks = cocktailPicks.concat(weightedSampleUnique(
      remainder, cocktailCount - cocktailPicks.length, drink => wheelCocktailWeight(drink, mood), rng));
  }
  while (cocktailPicks.length < cocktailCount && cocktailPool.length) {
    cocktailPicks = cocktailPicks.concat(weightedSampleUnique(
      cocktailPool, Math.min(cocktailCount - cocktailPicks.length, cocktailPool.length),
      drink => wheelCocktailWeight(drink, mood), rng));
  }
  let cocktailIndex = 0;
  function simpleEntry(id) {
    const outcome = wheel.outcomes[id];
    if (!outcome) return null;
    const arts = Array.isArray(outcome.art) ? outcome.art : [];
    const artIndex = artIndexes[id] || 0;
    artIndexes[id] = artIndex + 1;
    return {
      kind: 'simple', outcomeId: id, category: outcome.category,
      sector: outcome.sector, result: outcome.result,
      art: arts.length ? arts[artIndex % arts.length] : '',
      eligible: !mood.forcedOutcome || id === mood.forcedOutcome,
    };
  }
  function takeCategory(category) {
    const pool = categoryPools[category] || [];
    if (!pool.length) return null;
    const index = categoryIndexes[category] || 0;
    categoryIndexes[category] = index + 1;
    return simpleEntry(pool[index % pool.length]);
  }
  function takeCocktail() {
    const drink = cocktailPicks[cocktailIndex++];
    if (!drink) return null;
    const name = wheelDrinkName(drink);
    return {
      kind: 'cocktail', outcomeId: drink.id, category: 'cocktail',
      sector: name, result: name, art: `img/${drink.art || drink.id}.webp`,
      eligible: !mood.forcedOutcome,
    };
  }
  let lineup = mood.slots.map(slot => {
    if (slot === 'cocktail') return takeCocktail();
    if (slot === 'flex') return useBottle ? takeCategory('bottle') : takeCocktail();
    const pool = categoryPools[slot] || [];
    return pool.length ? takeCategory(slot) : takeCocktail();
  }).filter(Boolean);
  if (lineup.length !== 12) return [];
  const offset = Math.floor(wheelRng(rng) * lineup.length);
  lineup = lineup.slice(offset).concat(lineup.slice(0, offset));
  return lineup.map((entry, index) => Object.assign({ key: `${entry.kind}-${entry.outcomeId}-${index}` }, entry));
}

function selectWheelIndex(lineup, rng) {
  const eligible = (Array.isArray(lineup) ? lineup : [])
    .map((entry, index) => ({ entry, index })).filter(item => item.entry.eligible !== false);
  if (!eligible.length) return -1;
  return eligible[Math.floor(wheelRng(rng) * eligible.length)].index;
}

// ---------- wheel motion (design review T15–T16, from design_handoff_sipdeck/motion.js) ----------
// Damped spring as a CSS linear() easing; zeta < 1 overshoots, dur is the time to rest in ms.
function springLinear(zeta, dur, n) {
  const steps = n || 48, w = 6.9 / (zeta * dur / 1000), wd = w * Math.sqrt(1 - zeta * zeta), pts = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps * dur / 1000;
    pts.push((1 - Math.exp(-zeta * w * t) * (Math.cos(wd * t) + zeta * w / wd * Math.sin(wd * t))).toFixed(4));
  }
  pts[steps] = '1';
  return `linear(${pts.join(',')})`;
}

// 200 ms wind-up of −10°, one main curve whose speed is zero at both ends (derivative
// n(n+1)u(1−u)^(n−1), n = tail), a 4° overshoot and a 350 ms settle back.
// Owner 2026-09-25: the first three spins of a visit are slow with a long crawl before the stop,
// for suspense; after that the wheel spins quickly for whoever is spinning until they like the result.
const SPIN_BASE = { windup: 200, settle: 350, windupDeg: 10, overshootDeg: 4 };
const SPIN_SLOW = Object.assign({ main: 5600, turns: 4, tail: 3 }, SPIN_BASE);
const SPIN_FAST = Object.assign({ main: 2000, turns: 3, tail: 4 }, SPIN_BASE);
const SLOW_SPINS = 3;
const spinMs = s => s.windup + s.main + s.settle;
function spinAngle(t, travel, s = SPIN_SLOW) {
  if (t <= 0) return 0;
  if (t < s.windup) return -s.windupDeg * (1 - Math.cos(Math.PI * t / s.windup)) / 2;
  const t2 = t - s.windup;
  if (t2 < s.main) {
    const u = t2 / s.main;
    return -s.windupDeg + (travel + s.windupDeg + s.overshootDeg) * (1 - Math.pow(1 - u, s.tail) * (1 + s.tail * u));
  }
  const t3 = t2 - s.main;
  if (t3 < s.settle) {
    const x = t3 / s.settle, e = x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
    return travel + s.overshootDeg - s.overshootDeg * e;
  }
  return travel;
}

// Degrees from the current angle to a random safe spot inside sector `index`, after the profile's full turns.
function landingTravel(current, index, rng, count, s = SPIN_SLOW) {
  const sectors = count || 12, step = 360 / sectors, jitter = (wheelRng(rng) * 2 - 1) * step * 0.34;
  const desired = ((-index * step - jitter) % 360 + 360) % 360;
  const cur = ((current % 360) + 360) % 360;
  return s.turns * 360 + ((desired - cur) % 360 + 360) % 360;
}

// Sector under the top pointer for a disc rotated `angle` degrees.
function sectorAtAngle(angle, count) {
  const sectors = count || 12;
  return Math.floor((((-angle % 360) + 360) % 360 + 180 / sectors) / (360 / sectors)) % sectors;
}

const WHEEL_COLORS = {
  cocktail: 'oklch(0.9 0.045 150)', 'beer-cider': 'oklch(0.9 0.05 85)', wine: 'oklch(0.9 0.045 20)',
  shot: 'oklch(0.88 0.045 300)', water: 'oklch(0.91 0.045 230)', 'red-bull': '#E3DACA', bottle: 'oklch(0.9 0.05 60)',
};

function wheelSectorPath(index, count, radius) {
  const sectors = count || 12, r = radius || 49;
  const step = 360 / sectors, start = -90 + index * step - step / 2, end = start + step;
  const point = angle => {
    const rad = angle * Math.PI / 180;
    return [50 + r * Math.cos(rad), 50 + r * Math.sin(rad)];
  };
  const a = point(start), b = point(end);
  return `M50 50L${a[0].toFixed(3)} ${a[1].toFixed(3)}A${r} ${r} 0 0 1 ${b[0].toFixed(3)} ${b[1].toFixed(3)}Z`;
}

const GLASS_SILHOUETTES = {
  coupe: '<path d="M18 25h60c-3 17-13 25-30 25S21 42 18 25Z"/><path d="M48 50v27M32 79h32"/>',
  highball: '<path d="M29 14h38l-4 66H33l-4-66Z"/><path d="M34 25h28"/>',
  rocks: '<path d="M25 35h46l-5 43H30l-5-43Z"/><path d="M30 47h36"/>',
  martini: '<path d="M17 20h62L48 53 17 20Z"/><path d="M48 53v24M32 79h32"/>',
  flute: '<path d="M34 10h28c0 25-4 39-14 39S34 35 34 10Z"/><path d="M48 49v29M35 80h26"/>',
  shot: '<path d="M34 34h28l-3 38H37l-3-38Z"/><path d="M36 43h24"/>',
  wine: '<path d="M27 16h42c-1 25-8 37-21 37S28 41 27 16Z"/><path d="M48 53v24M34 79h28"/>',
};
const GLASS = GLASS_SILHOUETTES;
Object.assign(GLASS,{collins:GLASS.highball,goblet:GLASS.wine,hurricane:GLASS.highball,'irish-coffee':GLASS.highball,julep:GLASS.rocks,margarita:GLASS.martini});

function glassPlaceholder(glass) {
  const known = Object.prototype.hasOwnProperty.call(GLASS_SILHOUETTES, glass);
  const key = known ? glass : 'rocks';
  return `<svg viewBox="0 0 96 96" class="glass-ph glass-${key}" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">${GLASS_SILHOUETTES[key]}</g></svg>`;
}

function formatAmount(line, servings, unit, lang) {
  if (typeof line.ml === 'number') {
    const rounded = roundForUnit(convert(scaleMl(line.ml, servings), unit), unit);
    if (!rounded) return `${formatNumber(scaleMl(line.ml, servings), lang)} ml`; // below half a pouring step: the exact ml, never "0 cl"
    const display = unit === 'oz' ? formatOz(rounded, lang) : formatNumber(rounded, lang);
    return `${display} ${unit}`;
  }
  const scaled = line.qty * servings;
  const rounded = Number.isInteger(scaled) ? scaled : Math.round(scaled * 10) / 10 || scaled;
  return `${formatNumber(rounded, lang)} ${line.unit}`;
}

function formatLineAmount(line, servings, unit, lang) {
  if (line.unit === 'top') return t(lang, 'unit_top');
  if (line.unit === 'barspoon') {
    const spoons = line.qty * servings;
    return `${formatNumber(spoons, lang)} ${t(lang, 'unit_barspoon')} (${formatNumber(spoons / 2, lang)} cl)`;
  }
  const amount = formatAmount(line, servings, unit, lang);
  return typeof line.ml === 'number' ? amount : amount.replace(line.unit, t(lang, 'unit_' + line.unit));
}

// batch volumes: the measured liquid for the whole round and per glass, so it can be mixed in one jug.
// A barspoon is 5 ml, as formatLineAmount prints it. Dashes, pieces and a "top up" line have no volume
// here; a top-up is named, the rest is small. Not rounded to pouring steps like the lines are: the
// per-glass figure is measured out of the jug, so it has to be the total divided by the glasses.
function batchText(drink, servings, unit, lang) {
  // Grams are solids blended in (frozen berries, ice): the jug holds far more than the measured liquid,
  // so a per-glass figure from the liquid alone would be wrong. No note beats a wrong one.
  if (drink.ingredients.some(line => line.unit === 'gram')) return '';
  const each = drink.ingredients.reduce((sum, line) => sum + (typeof line.ml === 'number' ? line.ml : line.unit === 'barspoon' ? line.qty * 5 : 0), 0);
  if (servings < 2 || !each) return '';
  const vol = ml => {
    if (unit !== 'oz' && ml >= 1000) return `${formatNumber(Math.round(ml / 10) / 100, lang)} l`;
    const value = Math.round(convert(ml, unit) * 100) / 100;
    return `${unit === 'oz' && Number.isInteger(value * 4) ? formatOz(value, lang) : formatNumber(value, lang)} ${unit}`;
  };
  return t(lang, 'batch').replace('{total}', vol(each * servings)).replace('{each}', vol(each))
    + (drink.ingredients.some(line => line.unit === 'top') ? t(lang, 'batch_top') : '');
}

// ponytail: rough juice per fruit in ml, on the low side so a round doesn't run short. Fruit size varies,
// so these two numbers are the knob if real squeezing disagrees. Oranges stay out until someone asks.
const CITRUS_ML = new Map([['lime', 30], ['lemon', 40]]);
const CUTS_PER_FRUIT = 8; // wedges, slices or twists from one fruit

// how many limes and lemons a recipe takes, always rounded up: "Att köpa: ca 10 lime". Follows the catalog's
// madeFrom (juice) and form (garnish), so custom drinks that name a known ingredient are counted too.
function citrusText(drink, servings, ingredients, lang) {
  const fruits = new Map();
  drink.ingredients.forEach(line => {
    const ingredient = ingredients[line.id] || {};
    const fruit = [line.id, ingredient.form, ...(ingredient.madeFrom || [])].find(id => CITRUS_ML.has(id));
    if (!fruit) return;
    const each = typeof line.ml === 'number' ? line.ml / CITRUS_ML.get(fruit)
      : line.unit === 'barspoon' ? line.qty * 5 / CITRUS_ML.get(fruit)
      : line.unit === 'piece' && line.id === fruit ? line.qty
      : ['garnish', 'slice', 'piece'].includes(line.unit) ? line.qty / CUTS_PER_FRUIT : 0;
    if (each) fruits.set(fruit, (fruits.get(fruit) || 0) + each);
  });
  if (!fruits.size) return '';
  const list = [...fruits].map(([fruit, each]) => {
    const halves = Math.ceil(Math.round(each * servings * 2e6) / 1e6) / 2; // the inner round drops float noise before ceil
    const count = halves < 2 ? halves : Math.ceil(halves); // half a fruit tells a small recipe's size; nobody buys 9½
    return `${formatOz(count, lang)} ${t(lang, `citrus_${fruit}${count > 1 ? 's' : ''}`)}`;
  });
  return t(lang, 'citrus').replace('{list}', list.join(', '));
}

function drinkAsText(drink, ingredients, servings, unit, lang) {
  const name = typeof drink.name === 'string' ? drink.name : (drink.name[lang] || drink.name.en);
  const lines = [name, '', `${formatNumber(servings, lang)} ${t(lang, 'servings_copy')}`, '', t(lang, 'ingredients_title')];
  drink.ingredients.forEach(line => {
    const ingredient = ingredients[line.id] || {};
    const ingredientName = ingredient[lang] || ingredient.en || line.id;
    lines.push(`- ${formatLineAmount(line, servings, unit, lang)} ${ingredientName}`);
  });
  lines.push('', t(lang, 'method_title'), drink.method[lang] || drink.method.en);
  return lines.join('\n');
}

// ---------- F2 own drinks + F3 suggestions ----------
// the form's 8 glasses and 6 liquid colours are the F4 generic-image grid (img-generic/<glass>-<color>.webp, drawn by img-src/generic.py)
const CUSTOM_GLASSES = ['coupe', 'rocks', 'highball', 'martini', 'flute', 'wine', 'shot', 'collins'];
const CUSTOM_COLORS = { clear: '#E9E4D6', citrus: '#E6D36A', red: '#CF6A5C', green: '#93C27F', amber: '#C4863F', pink: '#E39AB8' };
const QTY_UNITS = ['dash', 'barspoon', 'teaspoon', 'drop', 'piece', 'leaf', 'slice', 'garnish', 'splash', 'top', 'gram'];
const ML_PER = { cl: 10, ml: 1, oz: 30 };

function slugify(text) {
  return String(text).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 64);
}

// form fields -> a drink in the catalog's own shape. A typed name that matches a catalog ingredient
// (either language) uses its id, so the pantry and the similarity check see it; anything else keeps its text as label.
function buildCustomDrink(f, ingredients) {
  const byName = {};
  Object.keys(ingredients).filter(id => !ingredients[id].custom)
    .forEach(id => [ingredients[id].en, ingredients[id].sv].forEach(n => { if (n) byName[n.toLowerCase()] = id; }));
  const lines = f.lines.filter(l => l.name.trim()).map(l => {
    const name = l.name.trim(), known = byName[name.toLowerCase()], amount = Number(l.amount);
    const line = { id: known || slugify(name) || 'ingrediens-' + Array.from(name, c => c.codePointAt(0).toString(36)).join('').slice(0, 50), essential: l.unit !== 'garnish' };
    if (ML_PER[l.unit]) line.ml = Math.round(amount * ML_PER[l.unit] * 10) / 10;
    else Object.assign(line, { qty: l.unit === 'top' || !(amount > 0) ? 1 : amount, unit: l.unit });
    if (!known) line.label = name.slice(0, 60);
    return line;
  });
  const drink = { id: f.id, custom: true, name: f.name.trim().slice(0, 80), glass: f.glass, color: f.color,
    bar: false, tags: [], ingredients: lines, method: { en: f.method.trim() } };
  if (f.source.trim()) drink.source = /^https:\/\/\S+$/.test(f.source.trim()) ? { label: f.source.trim(), url: f.source.trim() } : { label: f.source.trim() };
  return drink;
}

function essentialIds(drink) { return new Set(drink.ingredients.filter(l => l.essential).map(l => l.id)); }

// F3: the closest catalog drink when the essential ingredients overlap by Jaccard ≥ 0,6, else null
function similarDrink(drink, catalog) {
  const own = essentialIds(drink);
  let best = null;
  catalog.forEach(other => {
    if (other.custom || other.id === drink.id) return;
    const theirs = essentialIds(other), shared = Array.from(own).filter(id => theirs.has(id)).length;
    const all = own.size + theirs.size - shared, score = all ? shared / all : 0;
    if (score >= 0.6 && (!best || score > best.score)) best = { drink: other, score, shared, all };
  });
  return best;
}

// F2 sync: entries {id, drink, updatedAt}; per drink the newer edit wins, and a deletion (drink null) is an edit too
function mergeCustom(local, remote) {
  const out = {};
  local.concat(remote).forEach(e => { if (!out[e.id] || e.updatedAt > out[e.id].updatedAt) out[e.id] = e; });
  return Object.values(out);
}

if (typeof module !== 'undefined') module.exports = {
  STRINGS, t, UNITS, detectLang, defaultState, normalizeState, favoriteIdFromHash, drinkIdFromHash,
  scaleMl, convert, roundForUnit, formatNumber, formatOz, formatAmount,
  formatLineAmount, drinkAsText, batchText, citrusText,
  shuffle, freshFirst, likedTags, tasteThird, advanceQueue, swipeDirectionForKey, BASE_FILTERS, matchesFilters, canMake, filterDrinks,
  groupFamilies, deckCards, variantDiff,
  normalizeHome, coverage, swapFor, bridgeHome, classify, bottleKey, homeSources, homeGives, QUICK_START, shopping, findNextBottle, fold, onShelf,
  missingIngredients, mergeState, searchHaystack, matchesSearch, ingredientCounts, authErrorKey, AUTH_ERRORS,
  normalizeServingCount, MAX_SERVINGS,
  reconcileState, pulledState,
  weightedSampleUnique, wheelCocktailWeight, buildSpinLineup, selectWheelIndex,
  wheelSectorPath, springLinear, SPIN_SLOW, SPIN_FAST, SLOW_SPINS, spinMs, spinAngle, landingTravel, sectorAtAngle, WHEEL_COLORS,
  GLASS_SILHOUETTES, glassPlaceholder,
  WHEEL_EXTRAS, wheelExcludedOutcomes, CUSTOM_GLASSES, CUSTOM_COLORS, QTY_UNITS, slugify, buildCustomDrink, similarDrink, mergeCustom,
};

// ---------- app (browser only) ----------
if (typeof document !== 'undefined') (function () {
  const KEY = 'sipdeck';
  const $ = sel => document.querySelector(sel);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // a browser that blocks site data throws on the first touch: then this visit is kept in memory
  const localStorage = (() => {
    try { window.localStorage.getItem(KEY); return window.localStorage; } catch (e) {
      const kept = new Map();
      return { getItem: k => kept.has(k) ? kept.get(k) : null, setItem: (k, v) => { kept.set(k, String(v)); }, removeItem: k => { kept.delete(k); } };
    }
  })();
  const lang0 = detectLang(navigator.language);
  let raw = null;
  try { raw = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { raw = null; }
  let state = normalizeState(raw, lang0);

  // ---------- accounts + sync (BACKLOG 15): Firebase Auth identity + Worker/D1 state blob.
  // Logged out = untouched, unchanged localStorage-only behavior. ----------
  let fb = null, fbUser = null, fbPromise = null, pushTimer = null, pushPromise = null;
  let syncUid = null, syncBase = null, syncEtag = null, deletingAccount = false;
  let accountOpen = false, accountMode = 'login', accountEmail = ''; // transient UI: 'login' | 'register' | 'forgot'
  let redirectError = ''; // a failed Google redirect reports on the next start, shown until the next account action
  const API = 'https://sipdeck-api.sipdeck.workers.dev';
  const AUTH_KEY = KEY + '-auth';
  let redirecting = false; // leaving for Google: the mark must still be there on return, or nobody picks the sign-in up

  async function ensureFirebase() {
    if (fb) return fb;
    if (!fbPromise) fbPromise = Promise.all([
      import('https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js'),
      import('https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js'),
    ]).then(([core, auth]) => {
      const app = core.initializeApp({
        apiKey: 'AIzaSyCVDnImzoWxop-n1nKYfO7dde8qQl-SPZs',
        // same site as buildapp.se, so the redirect works without third-party storage; revert: 'sipdeck.firebaseapp.com'
        authDomain: 'sipdeck.buildapp.se',
        projectId: 'sipdeck',
        appId: '1:735040812464:web:ee5191404d377daac45275',
      });
      fb = { auth: auth.getAuth(app), ...auth };
      initFirebase();
      return fb;
    }).catch(err => { fbPromise = null; throw err; });
    return fbPromise;
  }

  let haveMemo = null; // what is at home, by source (see sources()); declared before the first save()
  function save() {
    haveMemo = null;
    localStorage.setItem(KEY, JSON.stringify(state));
    if (fbUser && !deletingAccount) pushState();
  }
  save(); // persist first-run defaults immediately
  // every state that arrives (first load, sign-in pull, a sync conflict) is migrated the same idempotent way
  function settle() {
    if (db) bridgeHome(state, db.ingredients);
    haveMemo = null;
    localStorage.setItem(KEY, JSON.stringify(state));
  }

  function lang() { return state.settings.lang; }
  function unit() { return lang() === 'sv' && state.settings.unit === 'oz' ? 'cl' : state.settings.unit; }
  function recipeUnits() { return lang() === 'sv' ? UNITS.slice(0, 2) : UNITS; }

  async function authedFetch(path, opts) {
    const user = fbUser;
    if (!user) throw new Error('Inte inloggad.');
    const token = await user.getIdToken();
    const headers = Object.assign({ 'Content-Type': 'application/json', Authorization: 'Bearer ' + token }, (opts && opts.headers) || {});
    return fetch(API + path, Object.assign({}, opts, { headers }));
  }

  const still = uid => !!fbUser && fbUser.uid === uid; // an answer that lands after sign-out belongs to nobody here
  const OWNER_KEY = KEY + '-owner'; // the account whose data this browser's state took in last
  function syncKey(uid) { return KEY + '-sync-' + uid; }
  function rememberSync(base, etag) {
    syncBase = normalizeState(base, lang());
    syncEtag = etag;
    localStorage.setItem(OWNER_KEY, syncUid);
    localStorage.setItem(syncKey(syncUid), JSON.stringify({ base: syncBase, etag }));
  }
  function restoreSync(uid) {
    syncUid = uid;
    syncBase = null;
    syncEtag = null;
    // what another account's state lacks is not this one's removals: union instead of a three-way merge
    const owner = localStorage.getItem(OWNER_KEY);
    if (owner && owner !== uid) return;
    try {
      const saved = JSON.parse(localStorage.getItem(syncKey(uid)) || 'null');
      if (saved && saved.base && typeof saved.etag === 'string') {
        syncBase = normalizeState(saved.base, lang());
        syncEtag = saved.etag;
      }
    } catch (e) { /* invalid local sync metadata starts a safe first merge */ }
  }

  function adoptState(serverState, etag) {
    state = pulledState(state, serverState, syncBase);
    syncEtag = etag;
    localStorage.setItem(OWNER_KEY, syncUid);
    settle();
  }

  async function flushState() {
    if (pushPromise || !fbUser || deletingAccount) return;
    const uid = fbUser.uid;
    pushPromise = (async () => {
      let again = true;
      while (again && fbUser && fbUser.uid === uid && !deletingAccount) {
        again = false;
        const outgoing = normalizeState(state, lang());
        const res = await authedFetch('/state', {
          method: 'PUT', body: JSON.stringify({ state: outgoing, etag: syncEtag }),
        });
        const data = await res.json();
        if (!still(uid)) return;
        if (res.status === 409 && typeof data.etag === 'string') {
          adoptState(data.state, data.etag);
          again = true;
        } else {
          if (!res.ok || typeof data.etag !== 'string') throw new Error(data.error || 'Synkningen misslyckades.');
          rememberSync(outgoing, data.etag);
          again = JSON.stringify(outgoing) !== JSON.stringify(state);
        }
      }
    })().catch(() => {}).finally(() => { pushPromise = null; });
    await pushPromise;
  }

  async function pullState() {
    try {
      const uid = fbUser.uid;
      restoreSync(uid);
      const res = await authedFetch('/state');
      const data = await res.json();
      if (!still(uid)) return;
      if (!res.ok || typeof data.etag !== 'string') throw new Error(data.error || 'Synkningen misslyckades.');
      const remote = normalizeState(data.state, lang());
      adoptState(data.state, data.etag);
      if (JSON.stringify(state) === JSON.stringify(remote)) rememberSync(remote, data.etag);
      else await flushState();
    } catch (e) { /* offline/blocked: stay on local state */ }
  }

  function pushState() {
    clearTimeout(pushTimer);
    pushTimer = setTimeout(flushState, 800);
  }
  function initFirebase() {
    fb.getRedirectResult(fb.auth).catch(err => {
      redirectError = authMessage(err);
      if (redirectError) { accountOpen = true; render(); }
    });
    fb.onAuthStateChanged(fb.auth, async user => {
      fbUser = user;
      authKnown = true;
      // cached Flaskor bottles belong to one account: signing out, or in as someone else, removes them
      if (flaskor && (!user || user.uid !== flaskor.uid)) dropFlaskor(false);
      haveMemo = null;
      if (user) {
        localStorage.setItem(AUTH_KEY, '1');
        await pullState();
        await Promise.all([pullCustom().catch(() => {}), loadMine().catch(() => {})]);
        // a device without a snapshot fetches once; otherwise only At home does, within its cache window
        if (!flaskor || /^#\/(hemma|skafferi)/.test(location.hash)) refreshFlaskor();
      }
      else {
        if (localStorage.getItem(AUTH_KEY) === '1') { // own drinks stay on the account, not in a shared browser
          clearCustom();
        }
        if (!redirecting) localStorage.removeItem(AUTH_KEY);
        clearTimeout(pushTimer);
        syncUid = syncBase = syncEtag = null;
        mySuggestions = {};
      }
      render();
    });
  }

  let db = null;       // null = loading; {ingredients, catalog, drinks = catalog + own drinks, families} once fetch resolves
  let drinksFailed = false;
  fetch('drinks.json').then(r => r.json()).then(data => {
    db = { ingredients: data.ingredients || {}, catalog: Array.isArray(data.drinks) ? data.drinks : [], drinks: [], families: data.families || {},
      products: Array.isArray(data.products) ? data.products : [] };
    applyCustom();
    const before = JSON.stringify(state.home);
    settle(); // the pantry migration needs the catalog: it runs here, and again whenever a synced state arrives
    if (JSON.stringify(state.home) !== before) save();
    render();
  }).catch(() => { drinksFailed = true; render(); });

  // F2: own drinks live outside the state blob (64 kB cap, three-way merge) as {id, drink, updatedAt}
  // entries, one per drink; drink null is a deletion that must win over a stale device too
  const CUSTOM_KEY = 'sipdeck.custom';
  // and up: true once the account has the entry
  function readCustom(key) {
    let list = [];
    try { list = JSON.parse(localStorage.getItem(key) || '[]'); } catch (e) { /* unreadable = none */ }
    return Array.isArray(list) ? list.filter(e => e && typeof e.id === 'string' && Number.isFinite(e.updatedAt) &&
      (e.drink === null || (e.drink && Array.isArray(e.drink.ingredients)))) : [];
  }
  let custom = readCustom(CUSTOM_KEY), mySuggestions = {};
  function saveCustom() { localStorage.setItem(CUSTOM_KEY, JSON.stringify(custom)); }
  // sign-out: what the account never got waits under its uid, out of sight, for its next sign-in here
  function clearCustom() {
    const uid = syncUid || localStorage.getItem(OWNER_KEY), key = CUSTOM_KEY + '-' + uid;
    const left = mergeCustom(readCustom(key), custom.filter(e => !e.up));
    if (uid && left.length) localStorage.setItem(key, JSON.stringify(left));
    custom = [];
    localStorage.removeItem(CUSTOM_KEY);
    if (db) applyCustom();
  }
  function customDrinks() { return custom.filter(e => e.drink).map(e => e.drink); }
  function applyCustom() {
    db.drinks = db.catalog.concat(customDrinks());
    customDrinks().forEach(d => d.ingredients.forEach(l => { // free-text ingredients get a name for pantry and lists
      if (!db.ingredients[l.id]) db.ingredients[l.id] = { en: l.label || l.id, sv: l.label || l.id, group: 'pantry', custom: true };
    }));
    deckQueue = null;
    haveMemo = null;
  }
  function putCustom(id, drink) {
    const old = custom.find(e => e.id === id);
    const entry = { id, drink, updatedAt: Math.max(Date.now(), old ? old.updatedAt + 1 : 0) };
    custom = mergeCustom(custom, [entry]);
    saveCustom();
    applyCustom();
    if (fbUser) pushCustom(entry).catch(() => {}); // offline: the next sign-in's pull uploads it
  }
  async function pushCustom(e) {
    const res = await authedFetch('/drinks/' + e.id + (e.drink ? '' : '?updatedAt=' + e.updatedAt),
      e.drink ? { method: 'PUT', body: JSON.stringify({ drink: e.drink, updatedAt: e.updatedAt }) } : { method: 'DELETE' });
    if ((res.ok || res.status === 409) && custom.includes(e)) { e.up = true; saveCustom(); }
  }
  async function pullCustom() {
    const uid = fbUser.uid, left = readCustom(CUSTOM_KEY + '-' + uid);
    if (left.length) {
      custom = mergeCustom(custom, left);
      saveCustom();
      localStorage.removeItem(CUSTOM_KEY + '-' + uid);
      if (db) { applyCustom(); render(); }
    }
    const res = await authedFetch('/drinks');
    if (!res.ok) return; // an API without /drinks keeps own drinks local
    const remote = (await res.json()).drinks;
    if (!still(uid)) return;
    const newer = custom.filter(e => !remote.some(r => r.id === e.id && r.updatedAt >= e.updatedAt));
    custom = mergeCustom(custom, remote);
    custom.forEach(e => { if (!newer.includes(e)) e.up = true; });
    saveCustom();
    if (db) { applyCustom(); render(); } // the deck on screen is redealt now, not after the uploads
    await Promise.all(newer.map(pushCustom));
  }
  async function loadMine() {
    const uid = fbUser.uid, res = await authedFetch('/suggestions/mine');
    if (!res.ok) return;
    const list = (await res.json()).suggestions;
    if (!still(uid)) return;
    mySuggestions = {};
    list.forEach(s => { mySuggestions[s.custom_id] = s; });
  }

  let wheelData = null, wheelFailed = false, wheelPromise = null;
  let wheelMoodId = null, wheelLineup = null, wheelResult = null;
  let wheelRotation = 0, wheelSpinning = false, wheelMuted = false, wheelLevel5Spins = 0;
  let wheelVisitActive = false, wheelOpenedFromHome = false, wheelSpinId = 0, wheelSpins = 0, wheelResultIndex = -1, wheelPicker = false;

  function loadWheelData() {
    if (wheelPromise) return wheelPromise;
    const rerenderRoutes = ['#/hjul', '#/installningar'];
    wheelPromise = fetch('wheel.json').then(r => {
      if (!r.ok) throw new Error('wheel data');
      return r.json();
    }).then(data => {
      wheelData = data;
      wheelFailed = false;
      syncWheelEntry();
      if (rerenderRoutes.includes(location.hash || '#/')) render();
      return data;
    }).catch(() => {
      wheelFailed = true;
      if (rerenderRoutes.includes(location.hash || '#/')) render();
    });
    return wheelPromise;
  }
  loadWheelData();

  function resetWheelVisit() {
    wheelSpinId++; // an unfinished spin never lands after the visit
    wheelSpins = 0;
    wheelPicker = false;
    wheelMoodId = null;
    wheelLineup = null;
    wheelResult = null;
    wheelRotation = 0;
    wheelSpinning = false;
    wheelMuted = false;
    wheelLevel5Spins = 0;
    wheelVisitActive = false;
    wheelOpenedFromHome = false;
  }

  // ---------- views ----------
  function waitText() { return t(lang(), drinksFailed ? 'deck_error' : 'deck_loading'); } // while there is no catalog
  function viewDeck() {
    if (!db) return `<p class="empty">${esc(waitText())}</p>`;
    if (!db.drinks.length) return `<p class="empty">${esc(t(lang(), 'deck_empty'))}</p>`;
    const f = state.settings.filters;
    const baseOptions = [`<option value="">${esc(t(lang(), 'settings_filter_base_none'))}</option>`]
      .concat(BASE_FILTERS.map(base => `<option value="${base}"${f.base === base ? ' selected' : ''}>${esc(t(lang(), 'base_' + base))}</option>`))
      .join('');
    const matches = deckIds();
    const filtered = !!(f.bar || f.alcoholFree || f.punch || f.base || makeableOnly);
    const chip = (name, on, label) => `<button class="fchip${on ? ' on' : ''}" data-chip="${name}" aria-pressed="${on}">${label}</button>`;
    // T11: the chips above the deck wrap, so every filter shows; the match count lives in the first chip
    const chips = `<div class="fchips" role="group" aria-label="${esc(t(lang(), 'filters_label'))}">
      ${chip('all', !filtered, `${esc(t(lang(), filtered ? 'chip_matches' : 'chip_all'))} <span class="amount">${matches.length}</span>`)}
      ${chip('bar', f.bar, esc(t(lang(), 'chip_bar')))}
      ${chip('alcohol-free', f.alcoholFree, esc(t(lang(), 'chip_alcohol_free')))}
      ${chip('punch', f.punch, esc(t(lang(), 'chip_punch')))}
      ${chip('makeable', makeableOnly, esc(t(lang(), 'chip_makeable')))}
      <label class="fchip fchip-select${f.base ? ' on' : ''}"><span aria-hidden="true">${esc(f.base ? t(lang(), 'base_' + f.base) : t(lang(), 'chip_base'))} ▾</span><select data-filter="base" aria-label="${esc(t(lang(), 'settings_filter_base'))}">${baseOptions}</select></label>
    </div>`;
    const deck = matches.length ? `<div class="deck" id="deck"></div>
      <div class="deck-actions">
        <button class="deck-skip" data-deck="-1">${esc(t(lang(), 'deck_skip'))}</button>
        <button class="deck-save" data-deck="1">${esc(t(lang(), 'deck_save'))}</button>
      </div>` : `<p class="empty">${esc(t(lang(), 'deck_no_matches'))}</p>`;
    return `<h1 class="sr-only">${esc(t(lang(), 'deck_title'))}</h1>${chips}${deck}`;
  }

  // ---------- deck: the one imperative-DOM zone (drag/flip animate outside re-renders) ----------
  let deckQueue = null; // drink ids, [0] = top card; survives view switches, reshuffles on exhaustion
  // ponytail: the last 12 top cards of this visit, in memory only; persist it if a reload should remember too
  const seenTop = [];
  let flippedId = null; // top-card id when showing the recipe back
  let favOpenId = null;  // id of the favorite currently opened in detail view, or null = list
  let favChecked = new Set(); // mixing progress for the open favorite; resets when it closes
  let favHistoryEntry = false; // true only when this session opened detail from the favorite list
  let makeableOnly = false; // transient deck mode; pantry itself is the persisted source of truth
  let searchFromApp = false; // opened with the search button, so there is a page to go back to
  let searchQuery = ''; // transient #/sok input; cleared whenever the route leaves search
  let pantryQuery = ''; // transient pantry filter; cleared whenever the route leaves the pantry
  let almostAll = false; // "Nästan klart" expanded; kept while the pantry is open
  let canAll = false; // the same for the drinks that can be mixed now
  let homeStart = null; // whether At home shows the quick start: decided on entry, kept until the person leaves
  let servingDrinkId = null, recipeServings = 1;

  function servingsFor(id) {
    if (servingDrinkId !== id) {
      servingDrinkId = id;
      recipeServings = (db.drinks.find(d => d.id === id) || {}).serves || 1;
    }
    return recipeServings;
  }

  function setServings(id, value) {
    servingDrinkId = id;
    recipeServings = normalizeServingCount(value);
  }

  function deckIds() {
    return deckCards(db.drinks, db.families, state.settings.filters, makeableOnly ? have() : null, state.favorites, db.ingredients);
  }

  function ensureQueue() {
    if (deckQueue && deckQueue.length) return;
    const tags = likedTags(db.drinks, state.favorites);
    const liked = new Set(db.drinks.filter(d => !state.favorites.includes(d.id) && (d.tags || []).some(tag => tags.includes(tag))).map(d => d.id));
    deckQueue = tasteThird(freshFirst(shuffle(deckIds()), seenTop), id => liked.has(id));
  }

  // F1: the family around a drink; familyPrimary is null for the primary itself and for standalone drinks
  function familyOf(drink) { return drink.family && db.families[drink.family] || null; }
  function familyPrimary(drink) {
    const family = familyOf(drink);
    return family && family.primary !== drink.id ? db.drinks.find(d => d.id === family.primary) || null : null;
  }
  function variantSeg(drink, act) {
    const family = familyOf(drink);
    if (!family) return '';
    const buttons = family.order.map(id => db.drinks.find(d => d.id === id)).filter(Boolean).map(v =>
      `<button data-${act}="variant" data-variant="${esc(v.id)}" aria-pressed="${v.id === drink.id}">${esc(localText(v.variantLabel) || v.name)}</button>`).join('');
    return `<div class="variant-seg" role="group" aria-label="${esc(t(lang(), 'variants_label'))}">${buttons}</div>`;
  }
  function centerVariant(root) {
    root.querySelectorAll('.variant-seg').forEach(seg => {
      const on = seg.querySelector('[aria-pressed="true"]');
      if (on) seg.scrollLeft = on.offsetLeft - (seg.clientWidth - on.offsetWidth) / 2;
    });
  }
  function variantWithout(diff) {
    return diff.removed.length ? `<p class="variant-without">${esc(t(lang(), 'variant_without') + diff.removed.map(line => ingName(line.id)).join(', '))}</p>` : '';
  }

  function ingName(id) {
    const n = db.ingredients[id];
    return n ? (n[lang()] || n.en) : id;
  }

  function taxonomyName(kind, id) {
    return t(lang(), kind + '_' + String(id).replace(/-/g, '_'));
  }

  // an empty pantry means "not using the pantry", not "missing everything": no missing status then.
  // Optional lines (garnish) never count as missing, same rule as canMake.
  function isMissing(have, line) { return have.size > 0 && line.essential && !coverage(db.ingredients, have, line.id); }
  function missingTag() { return `<span class="missing-tag" aria-hidden="true">${esc(t(lang(), 'missing_tag'))}</span>`; }

  function chipTags(ingredients, have) {
    return ingredients.filter(l => l.essential)
      .map(l => {
        const missing = isMissing(have, l);
        return `<span class="chip${missing ? ' missing' : ''}">${missing ? `<span class="sr-only">${esc(t(lang(), 'missing_prefix'))}</span>` : ''}${esc(ingName(l.id))}</span>`;
      }).join('');
  }

  // garnish rows show a bare count; the word "garnish" moves to a right-hand tag
  function amountText(line, servings) {
    return line.unit === 'garnish' ? formatNumber(line.qty * servings, lang()) : formatLineAmount(line, servings, unit(), lang());
  }

  // right-hand column: missing, swap or substitute; garnish only when nothing else shows
  function lineTag(line, missing) {
    const tags = missing ? [missingTag()] : [], h = have(), swap = missing && swapFor(db.ingredients, h, line.id);
    const cover = !missing && line.essential && coverage(db.ingredients, h, line.id);
    // a swap is named next to the gap it could fill; a requirement met by another product says which one
    if (swap) tags.push(`<span class="diff-tag swap-tag">${esc(t(lang(), 'swap_with').replace('{name}', ingName(swap.id)))}</span>`);
    if (cover && cover.how === 'met') tags.push(`<span class="diff-tag">${esc(t(lang(), 'via').replace('{name}', ingName(cover.by)))}</span>`);
    if (!tags.length && line.unit === 'garnish') tags.push(`<span class="garnish-tag">${esc(t(lang(), 'unit_garnish'))}</span>`);
    return tags.length > 1 ? `<span class="line-tags">${tags.join('')}</span>` : tags.join('');
  }

  function ingLine(line, have, servings, index) {
    const missing = isMissing(have, line);
    const cls = (missing ? 'missing' : '') + (line.unit === 'garnish' ? ' garnish' : '');
    return `<li class="${cls.trim()}">${missing ? `<span class="sr-only">${esc(t(lang(), 'missing_prefix'))}</span>` : ''}<span class="amount" data-line="${index}">${esc(amountText(line, servings))}</span><span>${esc(ingName(line.id))}</span>${lineTag(line, missing)}</li>`;
  }

  const METHOD_TAGS = ['stirred', 'frozen', 'layered'];
  function kindName(drink) { return drink.custom ? t(lang(), 'custom_tag') : taxonomyName('type', drink.type); }
  function recipeMeta(drink, withMethod) {
    const method = withMethod && (drink.tags || []).find(tag => METHOD_TAGS.includes(tag));
    return [!drink.custom && taxonomyName('type', drink.type), taxonomyName('glass', drink.glass), method && taxonomyName('method', method)]
      .filter(Boolean).join(' · ');
  }

  function batchNote(drink, servings) {
    const text = batchText(drink, servings, unit(), lang());
    const citrus = citrusText(drink, servings, db.ingredients, lang());
    return `<p class="batch-note" data-batch${text ? '' : ' hidden'}>${esc(text)}</p><p class="batch-note" data-citrus${citrus ? '' : ' hidden'}>${esc(citrus)}</p>`;
  }

  function servingWord(servings) { return t(lang(), servings === 1 ? 'serving_one' : 'serving_many'); }

  // shared by the card back (data-act) and the favorite detail (data-fav-act)
  function recipeControls(id, servings, act) {
    const selectedUnit = unit();
    const unitBtns = recipeUnits().map(u =>
      `<button data-${act}="unit" data-unit="${u}" aria-pressed="${u === selectedUnit}"${u === selectedUnit ? ' class="active"' : ''}>${u}</button>`).join('');
    return `<div class="stepper" role="group" aria-label="${esc(t(lang(), 'servings'))}">
        <button data-${act}="dec" aria-label="${esc(t(lang(), 'servings_decrease'))}">−</button>
        <input class="servings-input amount" data-servings data-id="${esc(id)}" type="number"
          min="1" max="${MAX_SERVINGS}" step="1" inputmode="numeric" value="${servings}"
          aria-label="${esc(t(lang(), 'servings'))}"><span class="servings-unit" aria-hidden="true">${esc(servingWord(servings))}</span>
        <button data-${act}="inc" aria-label="${esc(t(lang(), 'servings_increase'))}">+</button>
      </div>
      <div class="units" role="group" aria-label="${esc(t(lang(), 'settings_unit'))}">${unitBtns}</div>`;
  }

  // T13: steppers and units patch amounts, inputs and unit buttons in place instead of render()
  function refreshRecipes() {
    $('#view').querySelectorAll('.card, .fav-recipe').forEach(box => {
      const input = box.querySelector('[data-servings]');
      const drink = input && db.drinks.find(d => d.id === input.dataset.id);
      if (!drink) return;
      const servings = box.dataset.depth && box.dataset.depth !== '0' ? 1 : servingsFor(drink.id);
      input.value = servings;
      box.querySelector('.servings-unit').textContent = servingWord(servings);
      const note = box.querySelector('[data-batch]'), text = batchText(drink, servings, unit(), lang());
      note.textContent = text;
      note.hidden = !text;
      const citrusNote = box.querySelector('[data-citrus]'), citrus = citrusText(drink, servings, db.ingredients, lang());
      citrusNote.textContent = citrus;
      citrusNote.hidden = !citrus;
      box.querySelectorAll('.amount[data-line]').forEach(el => {
        el.textContent = amountText(drink.ingredients[Number(el.dataset.line)], servings);
      });
      box.querySelectorAll('.units button').forEach(b => {
        const on = b.dataset.unit === unit();
        b.classList.toggle('active', on);
        b.setAttribute('aria-pressed', String(on));
      });
    });
  }

  function wireArt(img) {
    const revealArt = () => img.classList.add('loaded');
    img.addEventListener('load', revealArt, { once: true });
    img.addEventListener('error', () => { img.hidden = true; }, { once: true });
    if (img.complete && img.naturalWidth) revealArt();
  }

  function artMarkup(drink) {
    // own drinks share F4's generic art; a glass outside the 8 has no file, so wireArt hides the img and the silhouette stays
    const src = drink.custom ? `img-generic/${drink.glass}-${drink.color || 'clear'}` : `img/${drink.art || drink.id}`;
    return `${glassPlaceholder(drink.glass)}<img class="cocktail-art" src="${esc(src)}.webp" alt="" loading="lazy" decoding="async" draggable="false">`;
  }

  function buildCard(drink, depth, opts) {
    opts = opts || {};
    const flipped = 'flipped' in opts ? opts.flipped : (depth === 0 && flippedId === drink.id);
    const tint = opts.tint !== false;
    const el = document.createElement('article');
    el.className = 'card' + (flipped ? ' flipped' : '');
    el.dataset.depth = depth;
    el.dataset.id = drink.id;
    el.tabIndex = depth === 0 ? 0 : -1;
    el.inert = depth !== 0;
    el.setAttribute('aria-keyshortcuts', 'Enter Space ArrowLeft ArrowRight');
    el.setAttribute('aria-label', drink.name);
    const have = sources();
    const tags = chipTags(drink.ingredients, have);
    const servings = depth === 0 ? servingsFor(drink.id) : 1;
    const hint = state.settings.seenFlipHint ? '' : `<span class="flip-hint">${esc(t(lang(), 'flip_hint'))}</span>`;
    const source = drink.source && drink.source.label
      ? `<p class="card-source">${esc(t(lang(), 'source_label'))}: ${esc(drink.source.label)}</p>` : '';
    const family = familyOf(drink), others = family ? family.order.length - 1 : 0;
    const variants = others ? `<span class="chip variant-chip">${esc(t(lang(), others === 1 ? 'variants_one' : 'variants_many').replace('{n}', others))}</span>` : '';
    const diff = variantDiff(drink, familyPrimary(drink));
    el.innerHTML = `
      <div class="card-inner">
        <div class="card-face card-front">
          <div class="card-art">${artMarkup(drink)}</div>
          <div class="card-title"><h2 class="card-name">${esc(drink.name)}</h2>${hint}</div>
          <div class="card-meta">${esc(recipeMeta(drink, false))}</div>
          <div class="card-tags">${tags}${variants}${drink.custom ? `<span class="chip custom-chip">${esc(t(lang(), 'custom_tag'))}</span>` : ''}</div>
        </div>
        <div class="card-face card-back">
          ${variantSeg(drink, 'act')}
          <h2 class="card-name">${esc(drink.name)}</h2>
          <div class="card-meta">${esc(recipeMeta(drink, true))}</div>
          <div class="card-recipe">
            <ul class="ing">${drink.ingredients.map((l, i) => ingLine(l, have, servings, i)).join('')}</ul>
            ${batchNote(drink, servings)}
            ${variantWithout(diff)}
            <p class="card-method">${esc(drink.method[lang()] || drink.method.en)}</p>
          </div>
          <div class="card-ctrl">${recipeControls(drink.id, servings, 'act')}</div>
          ${source}
        </div>
      </div>${tint ? `
      <div class="tint tint-save"></div>
      <div class="tint tint-skip"></div>
      <span class="swipe-label swipe-label-save" aria-hidden="true">${esc(t(lang(), 'swipe_save'))}</span>
      <span class="swipe-label swipe-label-skip" aria-hidden="true">${esc(t(lang(), 'swipe_skip'))}</span>` : ''}`;
    const art = el.querySelector('.cocktail-art');
    setCardFlipped(el, flipped);
    if (art) wireArt(art); // own drinks draw only the silhouette
    return el;
  }

  function setCardFlipped(card, flipped) {
    card.classList.toggle('flipped', flipped);
    card.setAttribute('aria-expanded', String(flipped));
    const front = card.querySelector('.card-front');
    const back = card.querySelector('.card-back');
    front.inert = flipped;
    back.inert = !flipped;
    front.setAttribute('aria-hidden', String(flipped));
    back.setAttribute('aria-hidden', String(!flipped));
  }

  function mountDeck() {
    const deckEl = $('#deck');
    if (!deckEl) return;
    ensureQueue();
    const byId = {};
    db.drinks.forEach(d => { byId[d.id] = d; });
    const visible = deckQueue.slice(0, 4);
    for (let i = visible.length - 1; i >= 0; i--) deckEl.appendChild(buildCard(byId[visible[i]], i));
    deckEl.addEventListener('click', e => {
      const b = e.target.closest('button[data-act]');
      if (!b) return;
      const s = state.settings;
      const card = b.closest('.card');
      const input = card && card.querySelector('[data-servings]');
      if (b.dataset.act === 'variant') return switchVariant(card, b.dataset.variant);
      if (b.dataset.act === 'inc') setServings(card.dataset.id, Number(input.value) + 1);
      else if (b.dataset.act === 'dec') setServings(card.dataset.id, Number(input.value) - 1);
      else if (b.dataset.act === 'unit') { s.unit = b.dataset.unit; save(); }
      refreshRecipes();
    });
    attachDrag(deckEl.querySelector('.card[data-depth="0"]'));
  }

  // F1: the top card swaps to another variant in place, still flipped; Save then saves the one shown
  function switchVariant(card, id) {
    const drink = db.drinks.find(d => d.id === id);
    if (!drink || card.dataset.leaving || id === card.dataset.id) return;
    setServings(id, servingsFor(card.dataset.id));
    deckQueue[0] = flippedId = id;
    const next = buildCard(drink, 0);
    card.replaceWith(next);
    attachDrag(next);
    next.querySelector('.variant-seg [aria-pressed="true"]').focus();
  }

  // leavingCard is null when a card comes back (undo) instead of leaving
  function promoteDeck(leavingCard) {
    const deckEl = $('#deck');
    if (!deckEl) return;
    const moveFocus = leavingCard && (leavingCard === document.activeElement || leavingCard.contains(document.activeElement));
    if (leavingCard) {
      leavingCard.inert = true;
      leavingCard.tabIndex = -1;
      leavingCard.dataset.depth = 'out'; // never matches [data-depth="0"] while it flies away
    }
    ensureQueue();
    const desired = deckQueue.slice(0, 4);
    Array.from(deckEl.querySelectorAll('.card')).forEach(card => {
      if (card !== leavingCard && !desired.includes(card.dataset.id)) card.remove();
    });
    desired.forEach((id, depth) => {
      // a card still flying away is about to be removed: an undo builds a new one instead of reusing it
      let card = Array.from(deckEl.querySelectorAll('.card')).find(el => !el.dataset.leaving && el.dataset.id === id);
      if (!card) {
        const drink = db.drinks.find(item => item.id === id);
        card = buildCard(drink, depth);
        if (depth === 0) deckEl.appendChild(card); // a restored top card paints above the rest
        else deckEl.insertBefore(card, deckEl.firstChild);
        centerVariant(card);
      }
      card.dataset.depth = depth;
      card.tabIndex = depth === 0 ? 0 : -1;
      card.inert = depth !== 0;
      if (depth && card.classList.contains('flipped')) setCardFlipped(card, false); // an undo put a card on top of an open one
    });
    const nextCard = Array.from(deckEl.querySelectorAll('.card'))
      .find(el => el !== leavingCard && el.dataset.depth === '0');
    attachDrag(nextCard);
    if (moveFocus && nextCard) nextCard.focus();
  }

  function flipTop(card) {
    const id = deckQueue[0];
    flippedId = flippedId === id ? null : id;
    setCardFlipped(card, flippedId === id);
    if (!state.settings.seenFlipHint) { // the hint has done its job after the first flip
      state.settings.seenFlipHint = true;
      save();
      $('#view').querySelectorAll('.flip-hint').forEach(el => el.remove());
    }
  }

  function attachDrag(card) {
    if (!card || card.dataset.drag) return; // back on top after an undo: the handlers are already there
    card.dataset.drag = 'on';
    const cues = ['.tint-save', '.tint-skip', '.swipe-label-save', '.swipe-label-skip'].map(sel => card.querySelector(sel));
    const showCues = (save, skip) => cues.forEach((el, i) => { el.style.opacity = i % 2 ? skip : save; });
    const threshold = () => card.offsetWidth * 0.35;
    let dragging = false, moved = false, startX = 0, startY = 0, dx = 0, dy = 0;
    let lastX = 0, lastT = 0, vx = 0;

    card.addEventListener('keydown', e => {
      if (e.target !== card || (e.key !== 'Enter' && e.key !== ' ')) return;
      e.preventDefault();
      flipTop(card);
    });

    card.addEventListener('pointerdown', e => {
      if (e.target.closest('.card-ctrl, .variant-seg')) return; // controls are dead zones
      if (!e.target.closest('.card-recipe')) e.preventDefault(); // let recipe text scroll vertically
      dragging = true; moved = false;
      startX = lastX = e.clientX; startY = e.clientY; dx = dy = vx = 0; lastT = e.timeStamp;
      try { card.setPointerCapture(e.pointerId); } catch (err) { /* capture is nice-to-have; drag works without it */ }
      card.style.transition = 'none';
      card.style.willChange = 'transform';
    });

    card.addEventListener('pointermove', e => {
      if (!dragging) return;
      dx = e.clientX - startX; dy = e.clientY - startY;
      if (Math.abs(dx) > 10 || Math.abs(dy) > 10) moved = true;
      const dt = e.timeStamp - lastT;
      if (dt > 0) { vx = (e.clientX - lastX) / dt; lastX = e.clientX; lastT = e.timeStamp; }
      card.style.transform = `translate(${dx}px, ${dy * 0.4}px) rotate(${dx * 0.04}deg)`;
      const p = dx / threshold();
      const a = Math.abs(p) < 0.3 ? 0 : Math.min(1, (Math.abs(p) - 0.3) / 0.7);
      showCues(p > 0 ? a : 0, p < 0 ? a : 0);
    });

    function settle(e) {
      if (!dragging) return;
      dragging = false;
      card.style.willChange = '';
      const flick = Math.abs(vx) > 0.6 && vx * dx > 0;
      if (Math.abs(dx) > threshold() || flick) {
        flyOff(card, dx > 0 ? 1 : -1, dy, dx, vx);
      } else {
        showCues(0, 0);
        card.style.transition = 'transform var(--sd-t-spring) var(--sd-ease-spring)';
        card.style.transform = '';
        if (!moved && !e.target.closest('.card-ctrl')) flipTop(card); // a tap, not a drag
      }
    }
    card.addEventListener('pointerup', settle);
    card.addEventListener('pointercancel', () => {
      dragging = false;
      card.style.willChange = '';
      card.style.transform = '';
      showCues(0, 0);
    });
    card.addEventListener('dragstart', e => e.preventDefault());
  }

  // dx/vx come from a drag: the exit keeps the finger's speed. Buttons and keys use the 320 ms token.
  function flyOff(card, dir, dy, dx, vx) {
    if (card.dataset.leaving) return;
    card.dataset.leaving = 'true';
    const x = (window.innerWidth + card.offsetWidth) * dir;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ms = reduced ? 0 : vx ? Math.max(180, Math.min(360, Math.abs(x - dx) / Math.max(Math.abs(vx), 0.8))) : 320;
    card.style.transition = `transform ${Math.round(ms)}ms var(--sd-ease-fly)`; // never fades, it leaves
    card.style.transform = `translate(${x}px, ${dy * 0.4}px) rotate(${dir * 18}deg)`;
    const id = deckQueue[0];
    if (seenTop.includes(id)) seenTop.splice(seenTop.indexOf(id), 1);
    if (seenTop.push(id) > 12) seenTop.shift();
    if (dir > 0) { // save (A3): idempotent, out of this cycle; exhaustion reshuffles the full set
      const had = state.favorites.includes(id);
      if (!had) state.favorites.push(id);
      if (navigator.vibrate) navigator.vibrate(12); // progressive: Android only; the wheel landing uses a longer 18 ms
      deckQueue = advanceQueue(deckQueue, true);
      save();
      updateNav();
      showToast(t(lang(), 'toast_saved'), () => {
        if (!had) state.favorites = state.favorites.filter(x => x !== id);
        save();
        updateNav();
        ensureQueue();
        if (db.drinks.some(d => d.id === id)) deckQueue = [id].concat(deckQueue.filter(x => x !== id)); // an own drink is gone after a sign-out
        flippedId = null;
        if (!$('#deck')) return render();
        promoteDeck(null);
        const back = $('#deck .card[data-depth="0"]');
        if (back) back.focus({ preventScroll: true }); // the pressed button is hidden, and arrow keys on it do nothing
      });
    } else { // skip (A2): to the back of the deck, nothing is ever dismissed
      deckQueue = advanceQueue(deckQueue, false);
    }
    flippedId = null; // flip state resets when a card leaves the top (A4)
    promoteDeck(card);
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      card.removeEventListener('transitionend', onEnd);
      card.remove();
    };
    const onEnd = e => { if (e.target === card) finish(); };
    card.addEventListener('transitionend', onEnd);
    setTimeout(finish, 450); // reduced-motion sets 0ms durations, which never fire transitionend
  }

  // ---------- toast with undo (T8): one at a time, 4 s ----------
  let toastTimer = null, toastUndo = null;
  function showToast(text, undo) {
    const el = $('#toast');
    el.querySelector('span').textContent = text;
    el.querySelector('button').textContent = t(lang(), 'undo');
    toastUndo = undo;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(hideToast, 4000);
  }
  function hideToast() { $('#toast').hidden = true; toastUndo = null; }
  $('#toast button').addEventListener('click', () => { const undo = toastUndo; hideToast(); if (undo) undo(); });

  // ---------- favorites: compact image list -> one continuous, swipe-free recipe detail ----------
  function favDrink() {
    return favOpenId && db ? db.drinks.find(d => d.id === favOpenId) || null : null;
  }

  function missingBadge(drink) {
    const h = have(), missing = h.size ? missingIngredients(drink, h, db.ingredients) : [];
    if (!missing.length) return '';
    const text = missing.length > 2
      ? t(lang(), 'missing_many')
      : t(lang(), 'missing_prefix') + missing.map(line => missingName(line, h)).join(', ');
    return `<span class="fav-missing">${esc(text)}</span>`;
  }
  // "Cointreau (swap: Triple sec)": the swap is shown, the drink still counts as missing the original
  function missingName(line, h) {
    const swap = swapFor(db.ingredients, h, line.id);
    return ingName(line.id) + (swap ? ` (${t(lang(), 'swap_with').replace('{name}', ingName(swap.id))})` : '');
  }
  // the explanation behind each swap on offer for this drink, below its ingredient list
  function swapNotes(drink) {
    const h = have();
    return missingIngredients(drink, h, db.ingredients).map(line => {
      const swap = h.size && swapFor(db.ingredients, h, line.id);
      return swap ? `<p class="variant-without">${esc(t(lang(), 'swap_note').replace('{by}', ingName(swap.id)).replace('{name}', ingName(line.id)) + ' ' + (swap[lang()] || swap.en))}</p>` : '';
    }).join('');
  }

  function copyText(text) {
    return navigator.clipboard.writeText(text);
  }

  function viewFavorites() {
    const title = `<h1 class="screen-title">${esc(t(lang(), 'favorites_title'))}</h1>`;
    if (!db) return `${title}<p class="empty">${esc(waitText())}</p>`; // ponytail: shared fetch, same loading copy
    const open = favDrink();
    if (favOpenId && !open) favOpenId = null; // favorite id vanished from db: just close, no crash
    if (open) {
      const servings = servingsFor(open.id);
      const have = sources();
      const tags = chipTags(open.ingredients, have);
      const diff = variantDiff(open, familyPrimary(open));
      const ingredientRows = open.ingredients.map((line, i) => {
        const checked = favChecked.has(line.id);
        const missing = isMissing(have, line);
        return `<label class="fav-ing-row${checked ? ' done' : ''}${line.unit === 'garnish' ? ' garnish' : ''}">
          <input type="checkbox" data-fav-ing="${esc(line.id)}"${checked ? ' checked' : ''} aria-label="${esc(t(lang(), 'check_ingredient') + ' ' + ingName(line.id))}">
          <span class="amount" data-line="${i}">${esc(amountText(line, servings))}</span>
          <span>${missing ? `<span class="sr-only">${esc(t(lang(), 'missing_prefix'))}</span>` : ''}${esc(ingName(line.id))}</span>${lineTag(line, missing)}
        </label>`;
      }).join('');
      const sourceText = open.source && open.source.label ? `${esc(t(lang(), 'source_label'))}: ${esc(open.source.label)}` : '';
      const source = !sourceText ? '' : open.source.url
        ? `<p class="fav-source"><a href="${esc(open.source.url)}" target="_blank" rel="noopener noreferrer">${sourceText}</a></p>`
        : `<p class="fav-source">${sourceText}</p>`;
      const tools = open.custom
        ? `<span class="fav-tools"><a class="fav-remove" href="#/egen/${esc(open.id)}">${esc(t(lang(), 'custom_edit'))}</a>
          <button class="fav-remove" data-custom-act="delete" data-id="${esc(open.id)}">${esc(t(lang(), 'custom_delete'))}</button></span>`
        : `<button class="fav-remove" data-act="fav" data-id="${esc(open.id)}">${esc(t(lang(), state.favorites.includes(open.id) ? 'fav_unfavorite' : 'fav_add'))}</button>`;
      const suggest = !open.custom ? '' : mySuggestions[open.id] ? suggestStatus(mySuggestions[open.id])
        : `<p><a class="pill-btn suggest-open" href="#/foresla/${esc(open.id)}">${esc(t(lang(), 'suggest_title'))}</a></p>`;
      return `<div class="fav-toolbar">
          <button id="favClose" class="fav-back">${esc(t(lang(), 'fav_back'))}</button>
          ${tools}
        </div>
        <article class="fav-detail">
          <section class="fav-hero">
            ${variantSeg(open, 'fav-act')}
            <div class="fav-detail-art">${artMarkup(open)}</div>
            <h1 class="card-name">${esc(open.name)}</h1>
            <div class="card-meta">${esc(recipeMeta(open, true))}</div>
            <div class="card-tags">${tags}</div>
          </section>
          <section class="fav-recipe">
            <h2>${esc(t(lang(), 'recipe_title'))}</h2>
            <div class="fav-recipe-controls">${recipeControls(open.id, servings, 'fav-act')}</div>
            <h3>${esc(t(lang(), 'ingredients_title'))}</h3>
            <p class="fav-hint">${esc(t(lang(), 'ingredient_check_hint'))}</p>
            <div class="fav-ing-list">${ingredientRows}</div>
            ${variantWithout(diff)}${swapNotes(open)}${batchNote(open, servings)}
            <h3>${esc(t(lang(), 'method_title'))}</h3>
            <p class="fav-method">${esc(open.method[lang()] || open.method.en)}</p>
            ${source}
            <button class="fav-copy" data-copy-fav>${esc(t(lang(), 'copy_recipe'))}</button>
            ${suggest}
          </section>
        </article>`;
    }
    // own drinks get their own section below, so they are not listed twice when also saved
    const rows = state.favorites.map(id => db.drinks.find(d => d.id === id)).filter(d => d && !d.custom); // skip ids not in db
    const row = d => `
      <div class="list-card fav-row">
        <button class="fav-open" data-id="${esc(d.id)}">
          <span class="fav-thumb">${artMarkup(d)}</span>
          <span class="fav-info">
            <span class="name">${esc(d.name)}</span>
            <span class="meta">${esc(kindName(d))}${d.custom && mySuggestions[d.id] ? ' · ' + esc(t(lang(), 'suggest_status_' + mySuggestions[d.id].status)) : ''}</span>
            ${missingBadge(d)}
          </span>
        </button>
        ${d.custom ? '' : `<button class="fav-remove" data-act="fav" data-id="${esc(d.id)}" aria-label="${esc(t(lang(), 'fav_unfavorite'))}">&times;</button>`}
      </div>`;
    const mine = customDrinks();
    const own = `<div class="section-head"><h2 class="pantry-almost-title">${esc(t(lang(), 'custom_title'))}</h2>
      <a class="pill-btn" href="#/egen">${esc(t(lang(), 'custom_new'))}</a></div>
      ${mine.length ? mine.map(row).join('') : `<p class="fav-hint">${esc(t(lang(), 'custom_empty'))}</p>`}`;
    if (!rows.length) return `${title}<p class="empty">${esc(t(lang(), 'favorites_empty'))}</p>
      <p class="empty-action"><a class="pill-btn" href="#/">${esc(t(lang(), 'favorites_to_deck'))}</a></p>${own}`;
    return `${title}${rows.map(row).join('')}${own}`;
  }

  // F3: Sent → In review → Published (with a link to the catalog drink) or Declined with the curator's note
  function suggestStatus(s) {
    const note = s.status === 'declined' && s.note ? ': ' + esc(s.note) : '';
    const link = s.status === 'published' && s.drink_id ? ` · <a href="#/drink/${esc(s.drink_id)}">${esc(t(lang(), 'suggest_in_deck'))}</a>` : '';
    return `<p class="suggest-status">${esc(t(lang(), 'suggest_title'))}: <strong>${esc(t(lang(), 'suggest_status_' + s.status))}</strong>${note}${link}</p>`;
  }

  const pick = (name, value, on, label, extra) => `<label class="pick"${extra || ''}><input type="radio" name="${name}" value="${esc(value)}"${on ? ' checked' : ''}${extra ? ` aria-label="${esc(label)}"` : ''}><span>${extra ? '' : esc(label)}</span></label>`;
  function customLine(l) {
    const u = !l || typeof l.ml === 'number' ? unit() : l.unit;
    const amount = !l ? '' : typeof l.ml === 'number' ? Math.round(convert(l.ml, u) * 100) / 100 : l.qty;
    const units = recipeUnits().concat(QTY_UNITS).map(x =>
      `<option value="${x}"${x === u ? ' selected' : ''}>${esc(UNITS.includes(x) ? x : t(lang(), 'unit_' + x))}</option>`).join('');
    return `<div class="custom-line"><input name="amount" type="number" min="0" step="any" inputmode="decimal" aria-label="${esc(t(lang(), 'custom_amount'))}" value="${amount}"><select name="unit" aria-label="${esc(t(lang(), 'settings_unit'))}">${units}</select><input name="ing" list="ingredientList" maxlength="60" aria-label="${esc(t(lang(), 'custom_ingredient'))}" value="${l ? esc(ingName(l.id)) : ''}"><button type="button" data-custom-act="remove-line" aria-label="${esc(t(lang(), 'custom_remove_line'))}">&times;</button></div>`;
  }

  function viewCustomForm() {
    const id = hid(location.hash, '#/egen/'), d = id && db ? db.drinks.find(x => x.id === id && x.custom) : null;
    const title = `<h1 class="screen-title">${esc(t(lang(), d ? 'custom_edit_title' : 'custom_new_title'))}</h1>`;
    if (!db) return `${title}<p class="empty">${esc(waitText())}</p>`;
    const glass = d ? d.glass : CUSTOM_GLASSES[0], color = d && d.color ? d.color : 'clear';
    return `${title}<form id="customForm" class="account-form custom-form" data-id="${d ? esc(d.id) : ''}">
      <label>${esc(t(lang(), 'custom_name'))} <input name="name" required maxlength="80" value="${d ? esc(d.name) : ''}"></label>
      <fieldset><legend>${esc(t(lang(), 'custom_glass'))}</legend>
        <span class="fav-thumb custom-preview" id="customArt">${artMarkup({ custom: true, glass, color })}</span>
        <div class="picks">${CUSTOM_GLASSES.map(g => pick('glass', g, g === glass, taxonomyName('glass', g))).join('')}</div>
        <div class="picks">${Object.keys(CUSTOM_COLORS).map(c => pick('color', c, c === color, t(lang(), 'color_' + c), ` style="--swatch:${CUSTOM_COLORS[c]}"`)).join('')}</div>
      </fieldset>
      <fieldset><legend>${esc(t(lang(), 'ingredients_title'))}</legend>
        <div id="customLines">${(d ? d.ingredients : [null, null]).map(customLine).join('')}</div>
        <button type="button" class="account-link" data-custom-act="add-line">${esc(t(lang(), 'custom_add_line'))}</button>
      </fieldset>
      <label>${esc(t(lang(), 'method_title'))} <textarea name="method" required maxlength="2000" rows="4">${d ? esc(d.method.en) : ''}</textarea></label>
      <label>${esc(t(lang(), 'custom_source'))} <input name="source" maxlength="200" placeholder="${esc(t(lang(), 'custom_source_ph'))}" value="${d && d.source ? esc(d.source.label) : ''}"></label>
      <p id="customError" class="warn" role="status" hidden></p>
      <button type="submit" class="deck-save custom-save">${esc(t(lang(), 'custom_save'))}</button>
      <datalist id="ingredientList">${Object.keys(db.ingredients).filter(i => !db.ingredients[i].custom).map(i => `<option value="${esc(ingName(i))}">`).join('')}</datalist>
    </form>`;
  }

  function viewSuggest() {
    const id = hid(location.hash, '#/foresla/'), d = id && db ? db.drinks.find(x => x.id === id && x.custom) : null;
    const title = `<h1 class="screen-title">${esc(t(lang(), 'suggest_title'))}</h1>`;
    if (!d) return `${title}<p class="empty">${esc(db ? t(lang(), 'search_empty') : waitText())}</p>`;
    const head = `${title}<div class="fav-toolbar"><a class="fav-back" href="#/favoriter/${esc(d.id)}">${esc(t(lang(), 'fav_back'))}</a></div>
      <p class="suggest-drink">${esc(d.name)}</p>`;
    if (!fbUser) return `${head}<p class="fav-hint">${esc(t(lang(), 'suggest_login'))}</p>
      <p><a class="pill-btn" href="#/installningar">${esc(t(lang(), 'suggest_login_link'))}</a></p>`;
    if (mySuggestions[d.id]) return head + suggestStatus(mySuggestions[d.id]);
    const similar = similarDrink(d, db.catalog);
    const box = similar ? `<fieldset class="suggest-similar"><legend>${esc(t(lang(), 'suggest_similar'))}</legend>
        <div class="fav-row"><span class="fav-thumb">${artMarkup(similar.drink)}</span><span class="fav-info"><span class="name">${esc(similar.drink.name)}</span>
        <span class="meta">${esc(t(lang(), 'suggest_shared').replace('{n}', similar.shared).replace('{m}', similar.all))}</span></span></div>
        <div class="picks" role="group" aria-label="${esc(t(lang(), 'suggest_kind'))}">${pick('kind', 'variant', false, t(lang(), 'suggest_as_variant')).replace('<input', '<input required')}${pick('kind', 'new', false, t(lang(), 'suggest_as_new'))}</div>
      </fieldset>` : '';
    return `${head}<form id="suggestForm" class="account-form custom-form" data-id="${esc(d.id)}" data-similar="${similar ? esc(similar.drink.id) : ''}">
      ${box}
      <label>${esc(t(lang(), 'custom_source'))} <input name="source" maxlength="200" placeholder="${esc(t(lang(), 'custom_source_ph'))}" value="${d.source ? esc(d.source.label) : ''}"></label>
      <label>${esc(t(lang(), 'suggest_name'))} <input name="displayName" maxlength="60" autocomplete="nickname"></label>
      <label class="filter-toggle suggest-consent"><input type="checkbox" name="consent" required> <span>${esc(t(lang(), 'suggest_consent'))}</span></label>
      <p id="suggestError" class="warn" role="status" hidden></p>
      <button type="submit" class="deck-save custom-save">${esc(t(lang(), 'suggest_send'))}</button>
      <p class="fav-hint">${esc(t(lang(), 'suggest_hint'))}</p>
    </form>`;
  }

  // ---------- At home (ADR 0001): what is at home comes first, then search and add; Flaskor is optional ----------
  // ingredient id -> { manual, bottles }: the person's own marks and the Flaskor bottles, never merged
  function sources() {
    return haveMemo || (haveMemo = homeSources(state.home, flaskorOn() ? flaskor.bottles : [], db.products, db.ingredients));
  }
  function have() { return new Set(sources().keys()); }

  function homeRow(id, src, gives) {
    const names = src.bottles.map(b => b.name), also = (gives[id] || []).map(ingName).join(', ');
    const shown = names.slice(0, 3).join(', ') + (names.length > 3 ? ' ' + t(lang(), 'home_more').replace('{n}', names.length - 3) : '');
    return `<div class="list-card fav-row home-row">
      <a class="fav-info" href="#/med/${encodeURIComponent('is=' + id)}">
        <span class="name">${esc(ingName(id))}</span>
        ${also ? `<span class="meta">${esc(t(lang(), 'home_gives') + also)}</span>` : ''}
        ${names.length ? `<span class="meta home-src">${esc(t(lang(), 'home_from') + shown)}</span>` : ''}
        ${names.length && src.manual ? `<span class="meta">${esc(t(lang(), 'home_own'))}</span>` : ''}
      </a>
      ${src.manual ? `<button class="fav-remove" data-home-remove="${esc(id)}" aria-label="${esc(t(lang(), 'home_remove') + ' ' + ingName(id))}">&times;</button>` : ''}
    </div>`;
  }

  function homeHaveMarkup() {
    const rows = Array.from(sources()).sort((a, b) => ingName(a[0]).localeCompare(ingName(b[0]), lang())), gives = homeGives(db.ingredients);
    const shelf = (bar, key) => {
      const list = rows.filter(([id]) => onShelf(db.ingredients[id]) === bar);
      return `<h2 class="pantry-almost-title home-shelf">${esc(t(lang(), key))} · ${list.length}</h2>${list.map(([id, src]) => homeRow(id, src, gives)).join('')}`;
    };
    if (!rows.length && homeStart) return ''; // the quick start already says what to do
    return rows.length ? shelf(true, 'home_bar') + shelf(false, 'home_other') : `<p class="empty home-empty">${esc(t(lang(), 'home_empty'))}</p>`;
  }

  // every ingredient a person can have, most used first: preparations are listed under what they are made of,
  // and each item can be found by its name in both languages, by a product name and by a Flaskor bottle
  function homeAllMarkup() {
    const ings = db.ingredients, counts = {}, find = {}, gives = homeGives(ings);
    db.drinks.forEach(drink => new Set(drink.ingredients.flatMap(line =>
      [buyId(ings, line.id)].concat((ings[line.id] || {}).madeFrom || [], (ings[line.id] || {}).metBy || [])))
      .forEach(id => { counts[id] = (counts[id] || 0) + 1; }));
    Object.keys(ings).forEach(id => (ings[id].swap || []).forEach(s => { counts[s.id] = counts[s.id] || 0; }));
    db.products.forEach(rule => { if (rule.name && typeof rule.is === 'string') find[rule.is] = (find[rule.is] || '') + ' ' + rule.name.join(' '); });
    sources().forEach((src, id) => { find[id] = (find[id] || '') + ' ' + src.bottles.map(b => b.name).join(' '); });
    const groups = { spirits: [], liqueurs: [], fresh: [], pantry: [] };
    Object.keys(counts).filter(id => ings[id]).forEach(id => groups[groups[ings[id].group] ? ings[id].group : 'pantry'].push(id));
    return Object.keys(groups).map(group => {
      const items = groups[group]
        .sort((a, b) => counts[b] - counts[a] || ingName(a).localeCompare(ingName(b), lang()))
        .map(id => `<label class="pantry-item" data-find="${esc(fold([ings[id].en, ings[id].sv, find[id]].concat((gives[id] || []).map(ingName)).join(' ')))}"><input type="checkbox" data-pantry="${esc(id)}"${state.home.have.includes(id) ? ' checked' : ''}> <span>${esc(ingName(id))}${gives[id] ? `<small>${esc(gives[id].map(ingName).join(', '))}</small>` : ''}</span></label>`)
        .join('');
      return items ? `<fieldset class="pantry-group"><legend>${esc(t(lang(), 'pantry_group_' + group))}</legend><div class="pantry-list">${items}</div></fieldset>` : '';
    }).join('');
  }

  // one card per family, as in the deck, but never narrowed by the deck's filters
  function homeCards() {
    return deckCards(db.drinks, db.families, {}, have(), state.favorites, db.ingredients);
  }
  // owner 2026-09-25: the count says there are more; "show all" wraps the same cards downwards on request
  function rowHead(title, n, all, attr) {
    return `<div class="section-head almost-head"><h2 class="pantry-almost-title">${esc(t(lang(), title))} · ${n}</h2>${n > 2
      ? `<button class="pill-btn" ${attr} aria-expanded="${all}">${esc(t(lang(), all ? 'pantry_almost_fewer' : 'pantry_almost_all'))}</button>` : ''}</div>`;
  }
  function homeCanMarkup() {
    const ids = homeCards(), all = canAll && ids.length > 2;
    return ids.length ? `${rowHead('home_can', ids.length, all, 'data-can-all')}
      <div class="pantry-almost-list${all ? ' all' : ''}">${ids.map(id => db.drinks.find(d => d.id === id)).map(d => `
        <a class="list-card pantry-almost-row home-can-row" data-can="${esc(d.id)}" href="#/drink/${esc(d.id)}">
          <span class="fav-thumb">${artMarkup(d)}</span><span class="name">${esc(d.name)}</span>
        </a>`).join('')}</div>` : '';
  }
  function homeStartMarkup() {
    return `<section id="homeStart" aria-labelledby="homeStartTitle"><h2 class="pantry-almost-title" id="homeStartTitle">${esc(t(lang(), 'home_start'))}</h2>
      <p class="home-start-lead">${esc(t(lang(), 'home_start_lead'))}</p>
      <div class="home-chips">${QUICK_START.map(id => `<button class="home-chip" data-home-chip="${id}" aria-pressed="${state.home.have.includes(id)}"><span aria-hidden="true"></span>${esc(ingName(id))}</button>`).join('')}</div></section>`;
  }

  // Holdings come first (ADR 0001). With little at home the quick start is the holdings, as pressed chips,
  // with what they give right below.
  function viewHome() {
    const h = key => esc(t(lang(), key)), title = `<h1 class="screen-title">${h('pantry_title')}</h1>`;
    if (!db) return `${title}<p class="empty">${esc(waitText())}</p>`;
    if (homeStart === null) homeStart = have().size < 8 && !flaskorLinked();
    const can = `<div id="homeCan">${homeCanMarkup()}</div>`;
    return `<div class="section-head home-head">${title}<button class="pill-btn" data-home-add>${h('home_add')}</button></div>
      <p class="pantry-count" id="pantryCount" role="status">${esc(pantryCountText())}</p>
      ${homeStart ? `${homeStartMarkup()}${can}<div id="homeNext">${bestMarkup()}</div>` : ''}
      <div id="homeHave">${homeHaveMarkup()}</div>
      <div id="pantryAlmost">${pantryAlmostMarkup()}</div>
      ${homeStart ? '' : can}
      <div id="homeFlaskor">${flaskorMarkup()}</div>
      <h2 class="pantry-almost-title home-shelf">${h('home_add_title')}</h2>
      <input type="search" id="pantrySearch" class="search-input" value="${esc(pantryQuery)}"
        placeholder="${h('pantry_search')}" aria-label="${h('pantry_search')}">
      <details id="homeAll"><summary>${h('home_all')}</summary>
        <p class="pantry-intro">${h('pantry_intro')}</p>${homeAllMarkup()}</details>
      <p class="empty" id="pantryNoHits" hidden>${h('pantry_search_empty')}</p>
      <div id="homeShop">${shopMarkup()}</div>`;
  }

  // the person's own mark, from a chip, a checkbox or a remove cross: every control follows
  function markHome(id, on) {
    state.home.have = state.home.have.filter(item => item !== id).concat(on ? id : []);
    const box = $(`#view [data-pantry="${CSS.escape(id)}"]`);
    if (box) box.checked = on;
    save();
    patchHome();
  }

  function patchCan() {
    const shown = new Map(Array.from($('#homeCan').querySelectorAll('[data-can]'), card => [card.dataset.can, card]));
    $('#homeCan').innerHTML = homeCanMarkup();
    $('#homeCan').querySelectorAll('[data-can]').forEach(card => { // a card that stays keeps its loaded picture
      if (shown.has(card.dataset.can)) card.replaceWith(shown.get(card.dataset.can));
      else wireArt(card.querySelector('.cocktail-art'));
    });
  }

  // a change At home patches the parts that depend on it; the chips, the checklist and the search field are
  // never re-rendered, so focus stays where the person is working
  function patchHome() {
    if (makeableOnly) deckQueue = null;
    if (!$('#homeHave')) return;
    const refocus = keepFocus();
    $('#pantryCount').textContent = pantryCountText();
    $('#view').querySelectorAll('[data-home-chip]').forEach(chip => chip.setAttribute('aria-pressed', state.home.have.includes(chip.dataset.homeChip)));
    patchCan();
    if ($('#homeNext')) $('#homeNext').innerHTML = bestMarkup();
    $('#homeHave').innerHTML = homeHaveMarkup();
    $('#pantryAlmost').innerHTML = pantryAlmostMarkup();
    $('#homeFlaskor').innerHTML = flaskorMarkup();
    $('#homeShop').innerHTML = shopMarkup();
    refocus();
  }

  function pantryCountText() {
    const n = homeCards().length; // the cards shown below and the deck's own count, so variants of one drink are one
    return t(lang(), n === 1 ? 'pantry_count_one' : 'pantry_count_many').replace('{n}', n);
  }

  function shopRow(x, why) {
    const ing = db.ingredients[x.id] || {};
    return `<div class="list-card fav-row home-row"><span class="fav-info"><span class="name">${esc(ingName(x.id))}</span><span class="meta">${esc(why)}</span></span>
        ${state.home.country === 'SE' && onShelf(ing) ? `<a class="fav-remove" href="${FLASKOR_APP}#/lagg-till?q=${encodeURIComponent(ing.buy || ing.sv)}" target="_blank" rel="noopener">${esc(t(lang(), 'shop_pick'))}</a>` : ''}</div>`;
  }
  const drinkName = id => (db.drinks.find(d => d.id === id) || {}).name;

  // over every drink, own ones too, as the count above; an empty home is "not using it", as for the drinks almost there
  function bestMarkup() {
    const h = have(), best = h.size ? findNextBottle(db.drinks, db.families, h, state.favorites, db.ingredients) : null;
    return best ? `<div id="homeBest"><h3 class="home-sub">${esc(t(lang(), 'shop_best'))}</h3>${shopRow(best, t(lang(), best.opens.length > 3 ? 'shop_best_many' : 'shop_opens')
      .replace('{n}', best.opens.length).replace('{names}', best.opens.slice(0, 3).map(drinkName).join(', ')))}</div>` : '';
  }

  // Shopping help: what the favorites are missing, the purchase that opens most of them first. The country
  // a person shops in is its own setting, not the language; only Sweden has a product route (through Flaskor,
  // where a product is chosen before anything lands on the wishlist).
  function shopMarkup() {
    const h = have(), favs = state.favorites.map(id => db.drinks.find(d => d.id === id)).filter(Boolean);
    const list = shopping(favs, h, db.ingredients).slice(0, 6), best = bestMarkup();
    if (!list.length && !best) return '';
    const rows = list.map(x => shopRow(x, x.opens.length ? t(lang(), 'shop_opens').replace('{names}', x.opens.map(drinkName).join(', '))
      : t(lang(), x.needs.length === 1 ? 'shop_needs_one' : 'shop_needs').replace('{n}', x.needs.length))).join('');
    const country = (code, key) => `<button data-country="${code}" aria-pressed="${state.home.country === code}"${state.home.country === code ? ' class="active"' : ''}>${esc(t(lang(), key))}</button>`;
    return `<h2 class="pantry-almost-title home-shelf">${esc(t(lang(), 'shop_title'))}</h2>
      ${rows && `<p class="pantry-intro">${esc(t(lang(), 'shop_lead'))}</p>${rows}`}${homeStart ? '' : best}
      <div class="home-country"><span>${esc(t(lang(), 'shop_country'))}</span><div class="lang-toggle" role="group" aria-label="${esc(t(lang(), 'shop_country'))}">${country('', 'shop_none')}${country('SE', 'shop_se')}</div></div>`;
  }

  // drinks one ingredient away, first on the page but in a sideways row, so checking an item never
  // pushes the checkboxes down. An empty pantry is "not using the pantry", so no section then.
  function pantryAlmostMarkup() {
    const h = have(), almost = h.size ? db.drinks
      .map(drink => ({ drink, missing: missingIngredients(drink, h, db.ingredients) }))
      .filter(x => x.missing.length === 1) : [];
    const all = almostAll && almost.length > 2;
    return almost.length ? `
      ${rowHead('pantry_almost_title', almost.length, all, 'data-almost-all')}
      <div class="pantry-almost-list${all ? ' all' : ''}">${almost.map(({ drink, missing }) => `
        <a class="list-card pantry-almost-row" href="#/drink/${esc(drink.id)}">
          <span class="name">${esc(drink.name)}</span>
          <span class="meta">${esc(t(lang(), 'missing_prefix') + missingName(missing[0], h))}</span>
        </a>`).join('')}</div>` : '';
  }

  // the search hides items in place; the list is never re-rendered, so checkboxes keep focus
  function filterPantry() {
    const q = fold(pantryQuery.trim());
    let any = false;
    if (q) $('#homeAll').open = true; // a search shows its hits; without one the full list stays folded away
    $('#view').querySelectorAll('.pantry-group').forEach(group => {
      let shown = 0;
      group.querySelectorAll('.pantry-item').forEach(item => {
        item.hidden = !item.dataset.find.includes(q);
        if (!item.hidden) shown++;
      });
      group.hidden = !shown;
      any = any || shown > 0;
    });
    $('#pantryNoHits').hidden = any;
  }

  // ---------- optional Flaskor link (ADR 0001) ----------
  // The Flaskor Worker verifies this account's own Sipdeck token and looks the link up itself: nothing is
  // linked by email address, and nothing sent from here decides which household it is. The bottles are a
  // cached snapshot for the signed-in account. They never enter the synced blob, so no merge can revive one.
  const FLASKOR_API = 'https://flaskor-api.buildapp.se', FLASKOR_APP = 'https://buildapp.se/flaskor/', FLASKOR_KEY = KEY + '-flaskor';
  let flaskor = null, flaskorStale = false, flaskorBusy = false, flaskorEpoch = 0, flaskorCode = '', flaskorNote = '';
  let flaskorAllOpen = false, authKnown = false;
  try { flaskor = JSON.parse(localStorage.getItem(FLASKOR_KEY) || 'null'); } catch (e) { /* unreadable = none */ }
  if (!(flaskor && typeof flaskor.uid === 'string' && Array.isArray(flaskor.bottles))) flaskor = null;
  // until Firebase has answered (it may be unreachable) the snapshot of the account that was signed in is trusted
  function flaskorLinked() { // also before the bottles have been fetched
    return state.home.flaskor && (!!fbUser || !authKnown && localStorage.getItem(AUTH_KEY) === '1');
  }
  function flaskorOn() {
    return !!flaskor && flaskorLinked() && (!fbUser || fbUser.uid === flaskor.uid);
  }
  function setFlaskor(snapshot) {
    flaskor = snapshot;
    haveMemo = null;
    if (snapshot) localStorage.setItem(FLASKOR_KEY, JSON.stringify(snapshot));
    else localStorage.removeItem(FLASKOR_KEY);
  }
  // forget the link on this device; the new epoch turns every answer still on its way into a stale one
  function dropFlaskor(unlinked) {
    flaskorEpoch++;
    flaskorStale = false;
    setFlaskor(null);
    if (unlinked && (state.home.flaskor || Object.keys(state.home.picks).length)) {
      state.home.flaskor = false;
      state.home.picks = {};
      save();
    }
  }
  async function flaskorCall(method, path, body) {
    const token = await fbUser.getIdToken();
    const res = await fetch(FLASKOR_API + path, { method, body: body && JSON.stringify(body),
      headers: Object.assign({ Authorization: 'Bearer ' + token }, body ? { 'Content-Type': 'application/json' } : {}) });
    return { ok: res.ok, status: res.status, data: res.status === 204 ? {} : await res.json().catch(() => ({})) };
  }
  const flaskorGone = res => !!res && ['not_linked', 'revoked'].includes(res.data.code);

  // Fetched when At home opens and on the button, otherwise at most every five minutes: no polling. A network
  // failure keeps the last good snapshot and marks it stale; only Flaskor saying the link is gone removes it.
  async function refreshFlaskor(force) {
    if (!fbUser || !state.home.flaskor || flaskorBusy) return;
    if (!force && !flaskorStale && flaskorOn() && Date.now() - flaskor.at < 300000) return;
    const epoch = flaskorEpoch, uid = fbUser.uid;
    flaskorBusy = true;
    patchHome();
    const res = await flaskorCall('GET', '/api/sipdeck/bottles').catch(() => null);
    flaskorBusy = false;
    if (epoch === flaskorEpoch && fbUser && fbUser.uid === uid) { // a late answer never restores a link that is gone
      if (res && res.ok && res.data.contract === 1 && Array.isArray(res.data.bottles)) {
        flaskorStale = false;
        setFlaskor({ uid, at: Date.now(), household: String(res.data.household || ''),
          bottles: res.data.bottles.filter(b => b && typeof b.name === 'string' && Number.isFinite(b.id)) });
      } else if (flaskorGone(res)) {
        dropFlaskor(true);
        flaskorNote = t(lang(), 'flaskor_revoked');
      } else flaskorStale = true;
    }
    patchHome();
  }
  async function linkFlaskor(code) {
    flaskorEpoch++;
    flaskorCode = flaskorNote = '';
    const res = await flaskorCall('POST', '/api/sipdeck/link', { code }).catch(() => null);
    if (res && res.ok) {
      state.home.flaskor = true;
      save();
      await refreshFlaskor(true);
    } else flaskorNote = t(lang(), res && res.status !== 429 && res.status < 500 ? 'flaskor_bad_code' : 'flaskor_failed');
    patchHome();
  }
  async function unlinkFlaskor() {
    flaskorEpoch++; // an update still on its way must not bring the bottles back
    flaskorNote = '';
    const res = await flaskorCall('DELETE', '/api/sipdeck/link').catch(() => null);
    if (res && (res.ok || flaskorGone(res))) dropFlaskor(true); // the person's own marks are not touched
    else flaskorNote = t(lang(), 'flaskor_failed');
    patchHome();
  }

  // one bottle and what it counts as: the reviewed match by default, the person's own choice when they make one
  function bottlePick(b) {
    const ings = db.ingredients, c = classify(b, db.products, ings, state.home.picks), picked = c.why === 'pick';
    const now = c.id ? ingName(c.id) : t(lang(), c.sure ? 'flaskor_nothing' : 'flaskor_choose');
    const option = (value, label, on) => `<option value="${esc(value)}"${on ? ' selected' : ''}>${esc(label)}</option>`;
    const ids = Object.keys(ings).filter(id => !ings[id].form && !ings[id].custom && onShelf(ings[id]))
      .sort((x, y) => c.options.includes(y) - c.options.includes(x) || ingName(x).localeCompare(ingName(y), lang()));
    return `<label class="list-card home-pick"><span class="name">${esc(b.name)}</span>
      <span class="meta">${esc([b.category, b.style].filter(Boolean).join(' · '))}</span>
      <select data-flaskor-pick="${esc(c.key)}" aria-label="${esc(t(lang(), 'flaskor_choose') + ': ' + b.name)}">
        ${option('auto', picked ? t(lang(), 'flaskor_auto') : now, !picked)}${option('', t(lang(), 'flaskor_nothing'), picked && !c.id)}
        ${ids.map(id => option(id, ingName(id), picked && c.id === id)).join('')}</select></label>`;
  }

  function flaskorMarkup() {
    const h = key => esc(t(lang(), key)), head = '<h2 class="pantry-almost-title home-shelf">Flaskor</h2>';
    const note = flaskorNote ? `<p class="fav-hint" role="status">${esc(flaskorNote)}</p>` : '';
    if (!fbUser) return `${head}<p class="fav-hint">${h('flaskor_lead')}</p>
      <p class="home-actions"><a class="pill-btn" href="#/installningar">${h('flaskor_login')}</a></p>`;
    if (flaskorCode) return `${head}<p class="fav-hint">${esc(t(lang(), 'flaskor_confirm').replace('{email}', fbUser.email || ''))}</p>
      <p class="home-actions"><button class="pill-btn" data-flaskor="link">${h('flaskor_link')}</button><button class="account-link" data-flaskor="cancel">${h('account_cancel')}</button></p>`;
    if (!state.home.flaskor) return `${head}<p class="fav-hint">${h('flaskor_lead')} ${h('flaskor_how')}</p>
      <form id="flaskorForm" class="home-actions"><input class="search-input" name="code" required maxlength="64" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="${h('flaskor_code')}" placeholder="${h('flaskor_code')}"><button class="pill-btn">${h('flaskor_link')}</button></form>
      <p class="home-actions"><a class="account-link" href="${FLASKOR_APP}#/konto" target="_blank" rel="noopener">${h('flaskor_open')}</a></p>${note}`;
    const on = flaskorOn(), time = on ? new Date(flaskor.at).toLocaleString(lang() === 'sv' ? 'sv-SE' : 'en-GB', { dateStyle: 'medium', timeStyle: 'short' }) : '';
    const status = flaskorBusy ? t(lang(), 'flaskor_loading')
      : flaskorStale ? t(lang(), on ? 'flaskor_stale' : 'flaskor_failed').replace('{time}', time)
        : on ? t(lang(), 'flaskor_updated').replace('{time}', time) : '';
    const bottles = on ? flaskor.bottles : [], open = bottles.filter(b => !classify(b, db.products, db.ingredients, state.home.picks).sure);
    return `${head}${on ? `<p class="fav-hint">${esc(t(lang(), 'flaskor_household').replace('{name}', flaskor.household))}</p>` : ''}
      <p class="fav-hint" id="flaskorStatus" role="status">${esc(status)}</p>
      <p class="home-actions"><button class="pill-btn" data-flaskor="refresh"${flaskorBusy ? ' disabled' : ''}>${h('flaskor_refresh')}</button><button class="account-link" data-flaskor="unlink">${h('flaskor_unlink')}</button></p>${note}
      ${open.length ? `<h3 class="home-sub">${esc(t(lang(), 'flaskor_review').replace('{n}', open.length))}</h3>${open.map(bottlePick).join('')}` : ''}
      ${bottles.length ? `<details id="flaskorAll"${flaskorAllOpen ? ' open' : ''}><summary>${esc(t(lang(), 'flaskor_all').replace('{n}', bottles.length))}</summary>${flaskorAllOpen ? bottles.map(bottlePick).join('') : ''}</details>` : ''}`;
  }

  function drinkRow(d) {
    const can = have().size && canMake(d, have(), db.ingredients) ? `<span class="fav-missing home-can">${esc(t(lang(), 'with_can'))}</span>` : '';
    return `<div class="list-card fav-row"><button class="fav-open" data-id="${esc(d.id)}"><span class="fav-thumb">${artMarkup(d)}</span>
      <span class="fav-info"><span class="name">${esc(d.name)}</span><span class="meta">${esc(kindName(d))}</span>${missingBadge(d) || can}</span></button></div>`;
  }

  // "Drinks with this": the context link from a bottle in Flaskor, and from each row At home. A bottle is
  // classified with the same rules as the link uses; it works signed out and without any link.
  function viewWith() {
    const p = new URLSearchParams(hid(location.hash, '#/med/') || ''), h = key => esc(t(lang(), key)), bottle = p.get('n') || '';
    const title = text => `<h1 class="screen-title">${esc(text)}</h1><div class="fav-toolbar"><a class="fav-back" href="#/hemma">${h('nav_pantry')}</a></div>`;
    if (!db) return `${title(bottle)}<p class="empty">${esc(waitText())}</p>`;
    let id = p.get('is'), c = null;
    if (!db.ingredients[id]) {
      c = classify({ id: 0, ref: p.get('ref'), kind: p.get('k') || 'spirit', name: bottle, producer: p.get('p'), category: p.get('c'),
        style: p.get('s'), country: p.get('o'), region: p.get('r') }, db.products, db.ingredients, state.home.picks);
      id = c.id;
    }
    if (!id) return `${title(bottle)}<p class="fav-hint">${h(c.options.length ? 'with_choose' : 'with_unknown')}</p>
      ${c.options.map(o => `<p><a class="pill-btn" href="#/med/${encodeURIComponent('is=' + o)}">${esc(ingName(o))}</a></p>`).join('')}`;
    const only = new Set([id]), list = db.drinks.filter(d => d.ingredients.some(l => coverage(db.ingredients, only, l.id)));
    return `${title(t(lang(), 'with_title').replace('{name}', c && bottle ? `${bottle} (${ingName(id)})` : ingName(id)))}
      ${list.map(drinkRow).join('') || `<p class="empty">${h('with_none')}</p>`}`;
  }

  function wheelMood() { return wheelData && wheelData.moods.find(mood => mood.id === wheelMoodId) || null; }
  function localText(value) { return value && (value[lang()] || value.en) || ''; }

  function wheelArtCentre(index) {
    const rad = index * 30 * Math.PI / 180;
    return [50 + 36 * Math.sin(rad), 50 - 36 * Math.cos(rad)].map(n => n.toFixed(3));
  }
  function wheelChoices() {
    return wheelLineup ? wheelLineup.map(entry => localText(entry.sector)).join(', ') : t(lang(), 'wheel_pick_below');
  }

  // T14: one colour per category, art in rings, sector names only with the wheelLabels setting.
  // Without a lineup this draws the neutral wheel shown before a mood is chosen (T4).
  function wheelSvgMarkup() {
    const labels = state.settings.wheelLabels;
    const defs = Array.from({ length: 12 }, (_, i) => {
      const [cx, cy] = wheelArtCentre(i);
      return `<clipPath id="wheel-art-${i}"><circle cx="${cx}" cy="${cy}" r="8.1"/></clipPath>`;
    }).join('');
    const sectors = Array.from({ length: 12 }, (_, i) => {
      const entry = wheelLineup && wheelLineup[i], [cx, cy] = wheelArtCentre(i);
      const flip = i > 6; // labels start at the hub and read outward; the left half turns so they stay upright
      const label = labels ? `<text class="wheel-sector-label" data-label="${i}" x="${flip ? 34.5 : 65.5}" y="50.9" text-anchor="${flip ? 'end' : 'start'}" transform="rotate(${i * 30 + (flip ? 90 : -90)} 50 50)">${entry ? esc(localText(entry.sector)) : ''}</text>` : '';
      return `<path class="wheel-sector" data-sector="${i}" d="${wheelSectorPath(i)}" fill="${entry ? WHEEL_COLORS[entry.category] : '#F4EDE2'}"/>` +
        `<circle class="wheel-art-ring" data-sector="${i}" cx="${cx}" cy="${cy}" r="8.5"/>` +
        `<image class="wheel-art" data-sector="${i}"${entry ? ` href="${esc(entry.art)}"` : ''} x="${(cx - 8.1).toFixed(3)}" y="${(cy - 8.1).toFixed(3)}" width="16.2" height="16.2" preserveAspectRatio="xMidYMid slice" clip-path="url(#wheel-art-${i})" transform="rotate(${i * 30} ${cx} ${cy})"/>${label}`;
    }).join('');
    return `<svg${wheelLineup ? '' : ' class="wheel-unset"'} viewBox="0 0 100 100" role="img" aria-label="${esc(wheelChoices())}"><defs>${defs}</defs>${sectors}<path class="wheel-win-outline" id="wheelWin" d=""/><circle class="wheel-rim" cx="50" cy="50" r="49.5"/></svg>`;
  }

  function wheelLegendMarkup() {
    if (!wheelLineup) return '';
    return Array.from(new Set(wheelLineup.map(entry => entry.category))).map(cat =>
      `<span class="wheel-key"><i style="background:${WHEEL_COLORS[cat]}"></i>${esc(t(lang(), 'wheel_cat_' + cat.replace(/-/g, '_')))}</span>`).join('');
  }

  function wheelSupportingCopy(mood) {
    return mood ? localText(mood.copy) : t(lang(), 'wheel_choose');
  }

  // Level 5 always lands on water; the line in the result card gets sharper with every landing.
  function forcedResultLine(mood) {
    const lines = [mood.copy].concat(Array.isArray(mood.repeatCopy) ? mood.repeatCopy : []);
    return localText(lines[Math.max(0, Math.min(wheelLevel5Spins, lines.length) - 1)]);
  }

  // T14.7–8: the mood picker and the result card share one slot under the wheel
  function wheelPanelMarkup() {
    const mood = wheelMood(), entry = wheelResult;
    if (!wheelData || !db) return `<p class="wheel-mood-copy">${esc(t(lang(), wheelFailed ? 'wheel_error' : 'wheel_loading'))}</p>`;
    if (!mood) return ''; // the moods sit in #wheelIntro over the wheel until the first choice
    if (entry && !wheelPicker) {
      const forced = !!(mood && mood.forcedOutcome);
      const safety = forced ? `<p class="wheel-safety">${esc(forcedResultLine(mood))}</p>` : '';
      // "Don't drink and drive" is an English idiom with no Swedish counterpart, so wheel.json has it in English
      // only; it takes the label's place so the tallest card stays one line short of Safari's toolbar.
      const label = forced && mood.safety && mood.safety[lang()] || t(lang(), 'wheel_result');
      const recipe = entry.kind === 'cocktail'
        ? `<button class="fav-open" data-id="${esc(entry.outcomeId)}">${esc(t(lang(), 'wheel_recipe'))}</button>` : '';
      return `<div class="wheel-result" id="wheelResult">
        <div class="wheel-result-head"><img class="wheel-result-art" src="${esc(entry.art)}" alt="">
          <div class="wheel-result-text"><p class="wheel-result-label">${esc(label)}</p>
          <h2 class="wheel-result-name">${esc(localText(entry.result))}</h2></div></div>
        ${safety}
        <div class="wheel-result-btns">${recipe}<button data-wheel-act="change">${esc(t(lang(), 'wheel_change'))} · ${esc(localText(mood.name))}</button></div>
      </div>`;
    }
    const moods = wheelData.moods.map((item, i) =>
      `<button class="wheel-mood" data-wheel-mood="${i}" aria-pressed="${item.id === wheelMoodId}"${wheelSpinning ? ' disabled' : ''}>${esc(localText(item.name))}</button>`).join('');
    return `<p class="wheel-q" id="wheelQ">${esc(t(lang(), 'wheel_intro'))}</p>
      <div class="wheel-moods" role="group" aria-labelledby="wheelQ">${moods}</div>
      <p class="wheel-mood-copy">${esc(wheelSupportingCopy(mood))}</p>`;
  }

  // Owner 2026-09-25: before the first choice of a visit the moods sit on a card over a shrunken, faded
  // wheel, so it is obvious what to do first. Choosing one sends the card down and grows the wheel.
  function wheelIntroMarkup() {
    if (wheelMood() || !wheelData || !db) return '';
    const moods = wheelData.moods.map((item, i) =>
      `<button class="wheel-intro-mood" data-wheel-mood="${i}"><span aria-hidden="true">${esc(item.emoji)}</span>${esc(localText(item.name))}</button>`).join('');
    return `<div class="wheel-intro-card" id="wheelIntro" role="group" aria-labelledby="wheelIntroQ">
      <h2 id="wheelIntroQ">${esc(t(lang(), 'wheel_intro'))}</h2>${moods}</div>`;
  }

  function viewWheel() {
    loadWheelData();
    const canSpin = !!(wheelMood() && wheelLineup && !wheelSpinning);
    return `<section class="wheel-screen">
      <div class="wheel-bg"></div>
      <header class="wheel-topbar">
        <button class="wheel-back" data-wheel-act="back">‹ ${esc(t(lang(), 'nav_deck'))}</button>
        <h1 class="wheel-title">${esc(t(lang(), 'wheel_title'))}</h1>
        <button class="wheel-sound" data-wheel-act="sound" aria-pressed="${!wheelMuted}">${esc(t(lang(), wheelMuted ? 'wheel_sound_off' : 'wheel_sound_on'))}</button>
      </header>
      <div class="wheel-body${wheelMood() ? '' : ' wheel-intro'}" id="wheelBody">
        <div class="wheel-window" aria-hidden="true">
          <p class="wheel-window-label" id="wheelWindowLabel"></p><p class="wheel-window-name" id="wheelWindowName"></p>
        </div>
        <div class="wheel-stage" id="wheelStage">
          <div class="wheel-disc" id="wheelDisc" style="transform:rotate(${wheelRotation}deg)">${wheelSvgMarkup()}</div>
          <button class="wheel-hub-button" id="wheelHub" data-wheel-act="spin"${canSpin ? '' : ' disabled'}>${esc(t(lang(), wheelResult ? 'wheel_respin' : 'wheel_spin'))}</button>
          <div class="wheel-pointer" id="wheelPointer" aria-hidden="true"></div>
          ${wheelIntroMarkup()}
        </div>
        <div class="wheel-lower">
          <div class="wheel-legend" id="wheelLegend" aria-hidden="true">${wheelLegendMarkup()}</div>
          <section class="wheel-panel" id="wheelPanel">${wheelPanelMarkup()}</section>
        </div>
        <p class="sr-only" id="wheelLive" aria-live="polite"></p>
      </div>
    </section>`;
  }

  // T14.2: the reading window names what sits under the pointer; after a landing it also marks the winner
  function setWheelWindow(label, name) {
    $('#wheelWindowLabel').textContent = t(lang(), label);
    $('#wheelWindowName').textContent = name;
  }
  function syncWheelWindow() {
    if (!wheelLineup) return setWheelWindow('wheel_first', t(lang(), 'wheel_pick_below'));
    const index = wheelResult ? wheelResultIndex : sectorAtAngle(wheelRotation, 12);
    setWheelWindow(wheelResult ? 'wheel_landed' : 'wheel_under', localText(wheelLineup[index].sector));
    if (!wheelResult) return;
    const stage = $('#wheelStage');
    $('#wheelWin').setAttribute('d', wheelSectorPath(wheelResultIndex, 12, 48.4));
    stage.querySelectorAll(`[data-sector="${wheelResultIndex}"],[data-label="${wheelResultIndex}"]`).forEach(el => el.classList.add('win'));
    stage.classList.add('wheel-landed');
  }

  // Fas 4: the account folds into one row. Native <details> keeps it keyboard- and reader-friendly;
  // accountOpen carries the open state across re-renders (sign-in, language).
  function accountSection() {
    const who = fbUser ? `<span class="account-who">${esc(fbUser.email || fbUser.displayName || '')}</span>` : '';
    return `<details class="account" id="account"${accountOpen ? ' open' : ''}>
      <summary><span>${esc(t(lang(), 'settings_sync'))}${who}</span><span class="account-chevron" aria-hidden="true">›</span></summary>
      <div id="accBody">${accountBody()}</div>
    </details>`;
  }

  function accountBody() {
    const error = `<p id="accError" class="warn" role="status" aria-live="polite" aria-atomic="true"${redirectError ? '' : ' hidden'}>${esc(redirectError)}</p>`;
    if (fbUser) {
      const providers = fbUser.providerData.map(p => p.providerId);
      const linkGoogle = providers.includes('google.com') ? '' : `<p><button data-acc="link-google">${esc(t(lang(), 'account_link_google'))}</button></p>`;
      const pwForm = providers.includes('password') ? '' : `<form id="pwForm" class="account-form">
        <label>${esc(t(lang(), 'account_create_password'))} <input type="password" id="accNewPw" minlength="6" maxlength="64" autocomplete="new-password" aria-describedby="accError" required></label>
        <p>${esc(t(lang(), 'account_share_hint'))}</p>
        <button type="submit">${esc(t(lang(), 'account_create_password'))}</button>
      </form>`;
      return `<p>${esc(t(lang(), 'account_signed_in_as'))} ${esc(fbUser.email || fbUser.displayName || '')}</p>
      ${linkGoogle}${pwForm}
      <div class="account-actions">
        <button data-acc="signout">${esc(t(lang(), 'account_signout'))}</button>
        <button data-acc="delete">${esc(t(lang(), 'account_delete'))}</button>
      </div>
      <p><a href="info.html#${lang()}">${esc(t(lang(), 'account_legal'))}</a></p>
      ${error}
      <dialog class="confirm-dialog" id="accDelete" aria-labelledby="accDeleteTitle">
        <h2 id="accDeleteTitle">${esc(t(lang(), 'account_delete_title'))}</h2>
        <p>${esc(t(lang(), 'account_delete_confirm'))}</p>
        <div class="account-actions">
          <button data-acc="delete-cancel" autofocus>${esc(t(lang(), 'account_cancel'))}</button>
          <button class="danger" data-acc="delete-confirm">${esc(t(lang(), 'account_delete'))}</button>
        </div>
      </dialog>`;
    }
    const emailField = `<label>${esc(t(lang(), 'account_email'))} <input type="email" id="accEmail" value="${esc(accountEmail)}" autocomplete="username" aria-describedby="accError" required></label>`;
    if (accountMode === 'forgot') return `<form id="forgotForm" class="account-form">
        <h3>${esc(t(lang(), 'account_forgot_title'))}</h3>
        <p>${esc(t(lang(), 'account_forgot_hint'))}</p>
        ${emailField}
        <div class="account-actions">
          <button type="submit" class="account-primary">${esc(t(lang(), 'account_forgot_send'))}</button>
          <button type="button" data-acc-mode="login">${esc(t(lang(), 'fav_back'))}</button>
        </div>
      </form>${error}`;
    const register = accountMode === 'register';
    const modeBtn = (mode, on) => `<button type="button" data-acc-mode="${mode}" aria-pressed="${on}">${esc(t(lang(), mode === 'login' ? 'account_login' : 'account_register'))}</button>`;
    return `<p>${esc(t(lang(), 'account_hint'))}</p>
      <button class="gsi" data-acc="google"><svg class="gsi-logo" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>${esc(t(lang(), 'account_google'))}</button>
      <div class="account-modes" role="group" aria-label="${esc(t(lang(), 'account_title'))}">${modeBtn('login', !register)}${modeBtn('register', register)}</div>
      <form id="emailForm" class="account-form">
        ${emailField}
        <label>${esc(t(lang(), 'account_password'))} <input type="password" id="accPw" minlength="6" maxlength="64" autocomplete="${register ? 'new' : 'current'}-password" aria-describedby="accError" required></label>
        <div class="account-actions">
          <button type="submit" class="account-primary">${esc(t(lang(), register ? 'account_register' : 'account_login'))}</button>
          ${register ? '' : `<button type="button" class="account-link" data-acc-mode="forgot">${esc(t(lang(), 'account_forgot'))}</button>`}
        </div>
      </form>
      <p><a href="info.html#${lang()}">${esc(t(lang(), 'account_legal'))}</a></p>
      ${error}`;
  }

  // Firebase codes in the app's own words; a closed Google popup or cancelled redirect is the user's choice, not an error
  function authMessage(err) {
    if (err && ['auth/popup-closed-by-user', 'auth/redirect-cancelled-by-user'].includes(err.code)) return '';
    const key = authErrorKey(err);
    return key ? t(lang(), key) : err.message;
  }
  function showAccountError(err) {
    const el = $('#accError'), msg = authMessage(err);
    if (!el || !msg) return;
    el.textContent = msg;
    el.hidden = false;
  }

  function viewSearch() {
    return `<section class="wheel-screen search-screen">
      <header class="wheel-topbar">
        <button class="wheel-back" data-search-act="back">‹ ${esc(t(lang(), 'wheel_back'))}</button>
        <span class="wheel-top-wordmark"><img src="design/wordmark.svg" alt="Sipdeck"></span>
      </header>
      <div class="wheel-body search-body">
        <h1 class="sr-only">${esc(t(lang(), 'search_title'))}</h1>
        <input type="search" id="searchInput" class="search-input" value="${esc(searchQuery)}"
          placeholder="${esc(t(lang(), 'search_placeholder'))}" aria-label="${esc(t(lang(), 'search_placeholder'))}">
        <div id="searchResults">${searchResults()}</div>
      </div>
    </section>`;
  }

  // F1: direct hits, then variants (a hit opens that variant), then drinks found only through a tag
  function searchResults() {
    const q = searchQuery.trim().toLowerCase();
    if (!db) return `<p class="empty">${esc(waitText())}</p>`;
    if (!q) return `<p class="empty">${esc(t(lang(), 'search_intro'))}</p>`;
    const direct = [], variants = [], tagged = [], tags = new Set();
    db.drinks.forEach(d => {
      if (matchesSearch(searchHaystack(d, d.ingredients.map(l => ingName(l.id))), q)) (familyPrimary(d) ? variants : direct).push(d);
      else {
        const hits = (d.tags || []).filter(tag => tag.includes(q));
        if (hits.length) { tagged.push(d); hits.forEach(tag => tags.add(tag)); }
      }
    });
    const meta = d => familyPrimary(d)
      ? t(lang(), 'variant_of').replace('{name}', familyOf(d).name).replace('{n}', familyOf(d).order.length)
      : kindName(d);
    const group = (title, list) => list.length ? (title ? `<h2 class="search-group">${esc(title)}</h2>` : '') + list.map(d => `
      <div class="list-card fav-row">
        <button class="fav-open" data-id="${esc(d.id)}">
          <span class="fav-thumb">${artMarkup(d)}</span>
          <span class="fav-info">
            <span class="name">${esc(d.name)}</span>
            <span class="meta">${esc(meta(d))}</span>
          </span>
        </button>
      </div>`).join('') : '';
    return group('', direct) + group(t(lang(), 'variants_label'), variants)
      + group(t(lang(), 'search_tagged').replace('{tags}', Array.from(tags).join(', ')), tagged)
      || `<p class="empty">${esc(t(lang(), 'search_empty'))}</p>`;
  }

  function viewSettings() {
    const s = state.settings;
    loadWheelData();
    const extraName = c => t(lang(), c === 'wine' ? 'wheel_extra_wine' : 'wheel_cat_' + c.replace(/-/g, '_'));
    return `<h1 class="screen-title">${esc(t(lang(), 'settings_title'))}</h1>
      ${accountSection()}
      <dl class="settings">
        <dt>${esc(t(lang(), 'settings_lang'))}</dt><dd><div class="lang-toggle" role="group" aria-label="${esc(t(lang(), 'settings_lang'))}">
          ${['en', 'sv'].map(code => `<button data-lang="${code}"${code === s.lang ? ' class="active" aria-pressed="true"' : ' aria-pressed="false"'}>${esc(t(lang(), 'language_' + code))}</button>`).join('')}
        </div></dd>
        <dt>${esc(t(lang(), 'settings_unit'))}</dt><dd><div class="lang-toggle" role="group" aria-label="${esc(t(lang(), 'settings_unit'))}">
          ${recipeUnits().map(u => `<button data-unit-setting="${u}"${u === unit() ? ' class="active" aria-pressed="true"' : ' aria-pressed="false"'}>${u}</button>`).join('')}
        </div></dd>
      </dl>
      <dl class="settings">
        <dt>${esc(t(lang(), 'settings_wheel_title'))}</dt>
        <dd>
          <label class="filter-toggle"><input type="checkbox" data-settings-act="wheel-favorites-only"${s.wheelFavoritesOnly ? ' checked' : ''}> <span>${esc(t(lang(), 'settings_wheel_favorites_only'))}</span></label>
          <label class="filter-toggle"><input type="checkbox" data-settings-act="wheel-labels"${s.wheelLabels ? ' checked' : ''}> <span>${esc(t(lang(), 'settings_wheel_labels'))}</span></label>
        </dd>
        <dt>${esc(t(lang(), 'settings_wheel_extras'))}</dt><dd><div class="lang-toggle" role="group" aria-label="${esc(t(lang(), 'settings_wheel_extras'))}">
          ${WHEEL_EXTRAS.map(c => `<button data-wheel-extra="${c}"${s.wheelExtras.includes(c) ? ' class="active" aria-pressed="true"' : ' aria-pressed="false"'}>${esc(extraName(c))}</button>`).join('')}
        </div></dd>
      </dl>`;
  }

  function random01() {
    return Math.random();
  }

  function wheelPrefs() {
    return {
      favoritesOnly: state.settings.wheelFavoritesOnly,
      favorites: state.favorites,
      excludedOutcomes: wheelExcludedOutcomes(wheelData, state.settings.wheelExtras),
    };
  }

  // T17: choosing a mood (again) builds a new lineup and patches the drawn wheel in a wave from the
  // pointer, 25 ms per sector. The rotation stays and nothing else is re-rendered.
  function selectWheelMood(index) {
    const mood = wheelData && db && !wheelSpinning && wheelData.moods[index];
    if (!mood) return;
    wheelMoodId = mood.id;
    wheelLineup = buildSpinLineup(wheelData, wheelMoodId, db.drinks, random01, wheelPrefs());
    wheelResult = null;
    wheelPicker = false;
    const stage = $('#wheelStage');
    if (!stage) return;
    const svg = stage.querySelector('svg'), top = sectorAtAngle(wheelRotation, 12);
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    stage.classList.remove('wheel-landed');
    stage.querySelectorAll('.win').forEach(el => el.classList.remove('win'));
    svg.classList.remove('wheel-unset');
    svg.setAttribute('aria-label', wheelChoices());
    for (let i = 0; i < 12; i++) {
      const distance = Math.min((i - top + 12) % 12, (top - i + 12) % 12);
      setTimeout(() => {
        const entry = wheelLineup && wheelLineup[i]; // read at patch time, so a quicker second choice always wins
        if (!entry) return;
        stage.querySelector(`.wheel-sector[data-sector="${i}"]`).setAttribute('fill', WHEEL_COLORS[entry.category]);
        stage.querySelector(`.wheel-art[data-sector="${i}"]`).setAttribute('href', entry.art);
        const label = stage.querySelector(`[data-label="${i}"]`);
        if (label) label.textContent = localText(entry.sector);
      }, reduced ? 0 : distance * 25);
    }
    $('#wheelLegend').innerHTML = wheelLegendMarkup();
    $('#wheelPanel').innerHTML = wheelPanelMarkup();
    const intro = $('#wheelIntro');
    if (intro) {
      // the card drops toward the picker's new place while the wheel grows back (CSS transition on .wheel-intro)
      const from = intro.querySelector('button').getBoundingClientRect(), to = ($('#wheelPanel .wheel-moods') || $('#wheelPanel')).getBoundingClientRect();
      $('#wheelBody').classList.remove('wheel-intro');
      intro.inert = true; // leaving: no second choice, and the picker below is now the only one
      intro.querySelectorAll('[data-wheel-mood]').forEach(el => el.removeAttribute('data-wheel-mood'));
      const drop = reduced ? [{ opacity: 1 }, { opacity: 0 }]
        : [{ opacity: 1 }, { opacity: 0, transform: `translateY(${Math.max(0, to.top - from.top)}px) scale(.9)` }];
      intro.animate(drop, { duration: reduced ? 150 : 380, easing: 'cubic-bezier(.3,0,.2,1)', fill: 'forwards' }).finished
        .then(() => intro.remove(), () => intro.remove());
      if (!reduced) $('#wheelPanel').animate([{ opacity: 0, transform: 'translateY(-12px)' }, { opacity: 1, transform: 'none' }],
        { duration: 320, delay: 220, easing: 'cubic-bezier(.2,0,0,1)', fill: 'backwards' });
    }
    const hub = $('#wheelHub');
    hub.disabled = false;
    hub.textContent = t(lang(), 'wheel_spin');
    syncWheelWindow();
    $('#wheelLive').textContent = t(lang(), 'wheel_ready');
    hub.focus();
  }

  function closeWheel() {
    if (wheelOpenedFromHome) history.back();
    else {
      history.replaceState(null, '', '#/');
      renderRoute();
    }
  }

  let wheelAudio = null;
  function audioContext() {
    if (wheelMuted) return null;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    try {
      if (!wheelAudio) wheelAudio = new AudioCtx();
      if (wheelAudio.state === 'suspended') {
        const resumed = wheelAudio.resume();
        if (resumed && resumed.catch) resumed.catch(() => {});
      }
      return wheelAudio;
    } catch (err) {
      wheelAudio = null; // sound is optional and must never block a spin
      return null;
    }
  }

  function wheelTone(frequency, duration, volume, delay) {
    const context = audioContext();
    if (!context) return;
    try {
      const start = context.currentTime + (delay || 0);
      const oscillator = context.createOscillator(), gain = context.createGain();
      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(frequency, start);
      gain.gain.setValueAtTime(Math.max(0.0001, volume), start);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
      oscillator.connect(gain); gain.connect(context.destination);
      oscillator.start(start); oscillator.stop(start + duration);
    } catch (err) { /* sound is optional and must never block a spin */ }
  }

  function landingSound() {
    wheelTone(390, .12, .035, 0);
    wheelTone(560, .18, .028, .07);
  }

  // T16: land, pause 150 ms (CSS delay), dim the losers, outline the winner, raise the result card
  function finishWheelSpin(index, end) {
    const mood = wheelMood();
    wheelRotation = end;
    wheelSpinning = false;
    wheelResult = wheelLineup[index];
    wheelResultIndex = index;
    wheelPicker = false;
    if (mood && mood.id === 'shitfaced') wheelLevel5Spins++;
    const disc = $('#wheelDisc');
    if (!disc) return;
    disc.style.transform = `rotate(${end}deg)`;
    syncWheelWindow();
    const hub = $('#wheelHub');
    hub.disabled = false;
    hub.textContent = t(lang(), 'wheel_respin');
    const panel = $('#wheelPanel');
    panel.innerHTML = wheelPanelMarkup();
    panel.querySelector('.wheel-result-art').addEventListener('error', e => { e.currentTarget.hidden = true; }, { once: true });
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const card = $('#wheelResult'), ease = springLinear(.85, 420);
      card.animate([{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, transform: 'none' }], { duration: 420, delay: 150, easing: ease, fill: 'backwards' });
      card.querySelector('.wheel-result-text').animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, delay: 210, fill: 'backwards' });
    }
    $('#wheelLive').textContent = localText(wheelResult.result);
    landingSound();
    if (navigator.vibrate) navigator.vibrate(18);
  }

  // T16: runSpin from motion.js. Only transforms are written per frame; no class toggles, no layout reads.
  function spinWheel() {
    const disc = $('#wheelDisc'), pointer = $('#wheelPointer');
    if (wheelSpinning || !wheelLineup || !disc) return;
    const index = selectWheelIndex(wheelLineup, random01);
    if (index < 0) return;
    const profile = ++wheelSpins > SLOW_SPINS ? SPIN_FAST : SPIN_SLOW, total = spinMs(profile);
    const spin = ++wheelSpinId, from = wheelRotation, travel = landingTravel(from, index, random01, 12, profile);
    wheelSpinning = true;
    wheelResult = null;
    wheelPicker = false;
    const stage = $('#wheelStage'), name = $('#wheelWindowName');
    stage.classList.remove('wheel-landed');
    stage.querySelectorAll('.win').forEach(el => el.classList.remove('win'));
    $('#wheelPanel').innerHTML = wheelPanelMarkup();
    $('#wheelHub').disabled = true;
    $('#wheelLive').textContent = t(lang(), 'wheel_spinning');
    $('#wheelWindowLabel').textContent = t(lang(), 'wheel_turning');
    audioContext(); // unlock Web Audio from the explicit user gesture
    let last = sectorAtAngle(from, 12), lastTick = -1e9, kick = 0;
    const finish = () => {
      if (spin !== wheelSpinId) return; // already finished, or the visit ended
      wheelSpinId++;
      pointer.style.transform = '';
      finishWheelSpin(index, from + travel);
    };
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return void setTimeout(finish, 150);
    const t0 = performance.now();
    const frame = now => {
      if (spin !== wheelSpinId) return;
      const elapsed = now - t0, angle = from + spinAngle(elapsed, travel, profile), sector = sectorAtAngle(angle, 12);
      disc.style.transform = `rotate(${angle}deg)`;
      if (sector !== last) {
        last = sector;
        name.textContent = localText(wheelLineup[sector].sector);
        const speed = Math.abs(spinAngle(elapsed + 8, travel, profile) - spinAngle(elapsed - 8, travel, profile)) / 16 * 1000;
        kick = Math.min(20, 7 + speed * .012);
        if (now - lastTick > 50) { // tick pitch and volume follow the speed, at most ~20 a second
          lastTick = now;
          const k = Math.min(1, speed / 900);
          wheelTone(520 + k * 480, .03, .012 + k * .01, 0);
        }
      }
      kick *= .8;
      pointer.style.transform = `rotate(${kick}deg)`;
      if (elapsed < total) requestAnimationFrame(frame); else finish();
    };
    requestAnimationFrame(frame);
    setTimeout(finish, total + 400); // a background tab pauses rAF, the result still arrives
  }

  // T15: FLIP between the header's mini wheel and the big disc, the same in every browser.
  // Only #wheelDisc flies (its rotation is part of every keyframe); it is measured on #wheelStage.
  function wheelFlip(open) {
    const layer = $('#wheelLayer'), mini = $('#wheelEntry .wheel-symbol'), home = $('.wrap'), disc = $('#wheelDisc');
    const a = mini.getBoundingClientRect(), b = $('#wheelStage').getBoundingClientRect();
    const rot = `rotate(${wheelRotation}deg)`, ez = 'cubic-bezier(.2,0,0,1)';
    // the CSS `scale` of the intro state applies outside this transform, so divide it back out
    const s = Number(getComputedStyle(disc).scale) || 1;
    const fly = `translate(${(a.left + a.width / 2 - b.left - b.width / 2) / s}px,${(a.top + a.height / 2 - b.top - b.height / 2) / s}px) scale(${a.width / b.width / s}) ${rot}`;
    const bg = layer.querySelector('.wheel-bg'), groups = ['.wheel-topbar', '.wheel-window,.wheel-hub-button,.wheel-pointer', '.wheel-lower'];
    const scaled = [{ transform: 'scale(.96)', opacity: .4 }], rest = [{ transform: 'none', opacity: 1 }];
    if (open) {
      mini.style.opacity = '0';
      home.animate(rest.concat(scaled), { duration: 420, easing: ez, fill: 'both' });
      bg.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 280 });
      groups.forEach((sel, i) => layer.querySelectorAll(sel).forEach(el => el.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 320, delay: 220 + i * 40, easing: ez, fill: 'backwards' })));
      $('#wheelIntro')?.animate([{ opacity: 0, transform: 'translateY(12px) scale(.96)' }, { opacity: 1, transform: 'none' }], { duration: 340, delay: 420, easing: ez, fill: 'backwards' });
      return disc.animate([{ transform: fly }, { transform: rot }], { duration: 600, easing: springLinear(.8, 600) }).finished
        .then(() => home.getAnimations().forEach(anim => anim.cancel()));
    }
    groups.forEach(sel => layer.querySelectorAll(sel).forEach(el => el.animate([{ opacity: 1 }, { opacity: 0, transform: 'translateY(4px)' }], { duration: 140, fill: 'forwards' })));
    bg.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300, delay: 140, fill: 'forwards' });
    home.animate(scaled.concat(rest), { duration: 420, delay: 100, easing: ez, fill: 'backwards' });
    return disc.animate([{ transform: rot }, { transform: fly }], { duration: 480, delay: 60, easing: springLinear(.92, 480), fill: 'forwards' }).finished;
  }

  // ---------- router: hashchange -> coarse re-render per view ----------
  const ROUTES = {
    '#/': { view: viewDeck, match: '#/' },
    '#/hjul': { view: viewWheel, match: null },
    '#/sok': { view: viewSearch, match: null },
    '#/favoriter': { view: viewFavorites, match: '#/favoriter' },
    '#/hemma': { view: viewHome, match: '#/hemma' },
    '#/skafferi': { view: viewHome, match: '#/hemma' }, // the pantry's old address keeps working
    '#/med': { view: viewWith, match: '#/hemma' },
    '#/installningar': { view: viewSettings, match: '#/installningar' },
    '#/egen': { view: viewCustomForm, match: '#/favoriter' },
    '#/foresla': { view: viewSuggest, match: '#/favoriter' },
  };

  function closeFavoriteDetail() {
    favOpenId = null;
    favChecked = new Set();
    if (favHistoryEntry) {
      favHistoryEntry = false;
      history.back();
    } else {
      history.replaceState(null, '', drinkIdFromHash(location.hash) ? '#/' : '#/favoriter');
      render();
    }
  }

  // T18: the entry shows at once and stays inactive until both catalogs have loaded
  function syncWheelEntry() {
    $('#wheelEntry').setAttribute('aria-disabled', String(!(db && wheelData)));
  }

  // new markup replaces the focused control: call the returned function afterwards to focus its successor
  function keepFocus() {
    const el = document.activeElement, view = $('#view');
    const attrs = view.contains(el) ? Array.from(el.attributes).filter(a => a.name === 'id' || a.name.startsWith('data-')) : [];
    const same = el && el.tagName + attrs.map(a => `[${a.name}="${CSS.escape(a.value)}"]`).join('');
    const from = el && el.selectionStart, to = el && el.selectionEnd; // the caret, or the next letters land first
    return () => {
      const next = view.contains(el) ? el : attrs.length && view.querySelector(same);
      if (!next || document.activeElement === el) return;
      next.focus({ preventScroll: true });
      if (Number.isInteger(from)) next.setSelectionRange(from, to);
    };
  }

  let lastRouteHash = null, renderedBase = null;
  function render() {
    requestAnimationFrame(() => centerVariant($('#view')));
    // a link code from Flaskor arrives in the address: it is kept in memory for the confirmation and taken out of the URL
    const linkCode = /^#\/hemma\/koppla\/([A-Za-z0-9]{8,64})$/.exec(location.hash);
    if (linkCode) {
      flaskorCode = linkCode[1];
      history.replaceState(null, '', '#/hemma');
    }
    const hash = location.hash || '#/';
    const detailId = favoriteIdFromHash(hash) || drinkIdFromHash(hash);
    const route = detailId !== null ? ROUTES['#/favoriter'] : (ROUTES[hash.replace(/^(#\/(?:egen|foresla|med))\/.+$/, '$1')] || ROUTES['#/']);
    const isWheel = route.view === viewWheel, layer = $('#wheelLayer');
    const base = isWheel ? viewDeck : route.view; // the wheel is a layer over the deck, which stays in #view
    const keepBase = base === viewDeck && renderedBase === viewDeck && (isWheel || !layer.hidden);
    if (isWheel && !wheelVisitActive) wheelVisitActive = true;
    else if (!isWheel && wheelVisitActive && detailId === null) resetWheelVisit(); // survives fav detail peek
    document.body.classList.toggle('wheel-mode', isWheel);
    document.body.classList.toggle('search-mode', route.view === viewSearch);
    if (route.view !== viewSearch && detailId === null) searchQuery = ''; // survives fav detail peek
    if (route.view !== viewHome) { pantryQuery = ''; almostAll = false; flaskorNote = ''; }
    else if (hash !== lastRouteHash) refreshFlaskor(); // opening At home fetches the bottles, within the cache window
    if (route.view !== viewHome && detailId === null) { canAll = false; homeStart = null; } // survives fav detail peek
    if (route.view === viewFavorites) {
      if (detailId !== favOpenId) favChecked = new Set();
      favOpenId = detailId;
      if (detailId === null) favHistoryEntry = false;
    } else if (favOpenId !== null) {
      favOpenId = null;
      favChecked = new Set();
      favHistoryEntry = false;
    }
    if (!keepBase) {
      // a background render (sign-in sync, another tab) must not touch a form being filled in: the live one stays
      const form = $('#view form[data-id]'), refocus = keepFocus();
      $('#view').innerHTML = base();
      const again = form && $('#' + form.id);
      if (again && again.dataset.id === form.dataset.id) again.replaceWith(form);
      if (base === viewDeck && db) mountDeck();
      if (base !== viewDeck) $('#view').querySelectorAll('.cocktail-art').forEach(wireArt);
      if (base === viewSearch && matchMedia('(pointer: fine)').matches) $('#searchInput').focus();
      if ($('#pantrySearch')) filterPantry();
      if (hash === lastRouteHash) refocus();
      renderedBase = base === viewDeck && !db ? null : base; // a loading deck is redrawn once the data lands
      // page change: only when the route changes, never on a re-render within one. The wheel keeps the
      // deck (keepBase), so opening and closing it never gets here. Search is a fixed overlay inside
      // #view, and a transform would become its containing block, so it only fades.
      if (lastRouteHash !== null && hash !== lastRouteHash && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
        $('#view').animate(base === viewSearch ? [{ opacity: 0 }, { opacity: 1 }]
          : [{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }], { duration: 160, easing: 'cubic-bezier(.2,0,0,1)' });
      }
    }
    layer.hidden = !isWheel;
    layer.innerHTML = isWheel ? viewWheel() : '';
    if (isWheel) syncWheelWindow();
    else {
      $('#wheelEntry .wheel-symbol').style.opacity = '';
      $('.wrap').getAnimations().forEach(anim => anim.cancel());
    }
    $('#view').inert = $('header.brand').inert = $('#nav').inert = isWheel;
    const heading = ((isWheel ? layer : $('#view')).querySelector('h1') || {}).textContent || '';
    document.title = base === viewDeck && !isWheel || !heading ? 'Sipdeck' : heading + ' · Sipdeck';
    if (hash !== lastRouteHash) { // announce the new screen once per route change, never per re-render
      if (lastRouteHash !== null) $('#routeLive').textContent = heading;
      lastRouteHash = hash;
    }
    document.documentElement.lang = lang();
    $('#wheelEntryLabel').textContent = t(lang(), 'wheel_entry');
    $('#wheelEntry').setAttribute('aria-label', t(lang(), 'wheel_entry'));
    $('#wheelEntry').hidden = base !== viewDeck;
    syncWheelEntry();
    $('#searchEntry').setAttribute('aria-label', t(lang(), 'search_entry'));
    $('#nav').setAttribute('aria-label', t(lang(), 'nav_label'));
    updateNav();
    document.querySelectorAll('#nav a').forEach(a => {
      a.classList.toggle('active', a.dataset.match === route.match);
      if (a.dataset.match === route.match) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
  }

  // labels plus the favorites counter (T8); called on every favorites change without a render()
  function updateNav() {
    const navLabels = { '#/': 'nav_deck', '#/favoriter': 'nav_favorites', '#/hemma': 'nav_pantry', '#/installningar': 'nav_settings' };
    const count = state.favorites.filter(id => !db || db.drinks.some(d => d.id === id)).length; // as the list: a deleted own drink is not there
    document.querySelectorAll('#nav a').forEach(a => {
      a.textContent = t(lang(), navLabels[a.dataset.match]);
      if (a.dataset.match === '#/favoriter' && count) {
        a.insertAdjacentHTML('beforeend', ` <span class="nav-count">${count}</span>`);
      }
    });
  }

  // T15: opening and closing the wheel FLIP from and to the mini wheel; reduced motion gets a 150 ms fade
  function renderRoute() {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches, layer = $('#wheelLayer');
    const opening = layer.hidden && location.hash === '#/hjul';
    if (!layer.hidden && location.hash !== '#/hjul') {
      layer.inert = true;
      const home = (location.hash || '#/') === '#/' && !reduced;
      const done = () => { layer.inert = false; render(); };
      (home ? wheelFlip(false) : layer.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 150, fill: 'forwards' }).finished).then(done, done);
      return;
    }
    render();
    if (!opening || layer.hidden) return;
    if (reduced || renderedBase !== viewDeck) layer.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 150 });
    else wheelFlip(true);
  }

  $('#view').addEventListener('click', async e => {
    const modeBtn = e.target.closest('[data-acc-mode]');
    if (modeBtn) { // switch login / register / forgot in place; the typed email carries over
      accountEmail = $('#accEmail').value;
      accountMode = modeBtn.dataset.accMode;
      $('#accBody').innerHTML = accountBody();
      ($('#accBody [aria-pressed="true"]') || $('#accEmail')).focus();
      return;
    }
    const accBtn = e.target.closest('[data-acc]');
    if (accBtn) {
      const action = accBtn.dataset.acc, dialog = $('#accDelete');
      redirectError = '';
      if (action === 'delete') return dialog.showModal();
      if (action === 'delete-cancel' || action === 'delete-confirm') dialog.close();
      if (action === 'delete-cancel') return;
      try {
        await ensureFirebase();
        if (action === 'google') {
          localStorage.setItem(AUTH_KEY, 'pending'); // not '1': Firebase first reports "nobody", which must not clear a guest's own drinks
          // T6: a popup from an installed iOS app opens outside it and never comes back, so standalone redirects
          const provider = new fb.GoogleAuthProvider();
          if (matchMedia('(display-mode: standalone)').matches || navigator.standalone) {
            redirecting = true;
            await fb.signInWithRedirect(fb.auth, provider);
          }
          else await fb.signInWithPopup(fb.auth, provider);
        }
        else if (action === 'link-google') { await fb.linkWithPopup(fbUser, new fb.GoogleAuthProvider()); render(); }
        else if (action === 'signout') await fb.signOut(fb.auth);
        else if (action === 'delete-confirm') {
          deletingAccount = true;
          clearTimeout(pushTimer);
          if (pushPromise) await pushPromise;
          const user = fbUser;
          const res = await authedFetch('/account', { method: 'DELETE' });
          const data = await res.json();
          if (!res.ok) throw Object.assign(new Error(data.error || 'Kunde inte radera synkad data.'), data);
          // the link in Flaskor is keyed on this account: remove it while the token still works (best effort)
          if (state.home.flaskor) await flaskorCall('DELETE', '/api/sipdeck/link').catch(() => {});
          dropFlaskor(false);
          localStorage.removeItem(syncKey(user.uid));
          localStorage.removeItem(CUSTOM_KEY + '-' + user.uid);
          custom.forEach(e => { e.up = true; }); // sign-out must not put anything aside for a deleted account
          localStorage.setItem(OWNER_KEY, '-'); // nobody's, and no trace of the deleted account
          await user.delete();
        }
      } catch (err) {
        showAccountError(err);
        redirecting = false;
      } finally {
        deletingAccount = false;
      }
      return;
    }
    const langBtn = e.target.closest('[data-lang], [data-unit-setting]');
    if (langBtn) {
      if (langBtn.dataset.lang) state.settings.lang = langBtn.dataset.lang;
      else state.settings.unit = langBtn.dataset.unitSetting;
      save();
      render();
      const again = $('#view').querySelector(langBtn.dataset.lang ? `[data-lang="${lang()}"]` : `[data-unit-setting="${unit()}"]`);
      if (again) again.focus(); // the re-render replaced the pressed button
      return;
    }
    const customAct = e.target.closest('[data-custom-act]');
    if (customAct) {
      const act = customAct.dataset.customAct, lines = $('#customLines');
      if (act === 'add-line') {
        lines.insertAdjacentHTML('beforeend', customLine());
        lines.lastElementChild.querySelector('input').focus();
      } else if (act === 'remove-line') {
        customAct.closest('.custom-line').remove();
        $('[data-custom-act="add-line"]').focus();
      } else if (act === 'delete') { // no dialog: the toast's undo brings it back
        const id = customAct.dataset.id, drink = customDrinks().find(d => d.id === id);
        putCustom(id, null);
        closeFavoriteDetail();
        showToast(t(lang(), 'toast_deleted'), () => { putCustom(id, drink); render(); });
      }
      return;
    }
    const deckBtn = e.target.closest('[data-deck]');
    if (deckBtn) {
      const card = $('#deck .card[data-depth="0"]');
      if (card && !card.dataset.leaving) flyOff(card, Number(deckBtn.dataset.deck), 0);
      return;
    }
    const chipBtn = e.target.closest('[data-chip]');
    if (chipBtn) {
      const f = state.settings.filters, name = chipBtn.dataset.chip;
      if (name === 'all') { f.bar = false; f.alcoholFree = false; f.punch = false; f.base = null; makeableOnly = false; }
      else if (name === 'bar') f.bar = !f.bar;
      else if (name === 'alcohol-free') f.alcoholFree = !f.alcoholFree;
      else if (name === 'punch') f.punch = !f.punch;
      else if (name === 'makeable') makeableOnly = !makeableOnly;
      deckQueue = null;
      flippedId = null;
      save();
      render();
      return;
    }
    if (e.target.closest('#favClose')) { closeFavoriteDetail(); return; }
    if (e.target.closest('[data-search-act="back"]')) { // opened directly, the step back would leave the app
      if (searchFromApp) history.back();
      else location.replace('#/');
      return;
    }
    const favAction = e.target.closest('[data-fav-act]');
    if (favAction) {
      const s = state.settings;
      const input = $('#view [data-servings]');
      if (favAction.dataset.favAct === 'variant') { // same screen, another variant: no page change or announcement
        const id = favAction.dataset.variant;
        setServings(id, servingsFor(favOpenId));
        lastRouteHash = (drinkIdFromHash(location.hash) !== null ? '#/drink/' : '#/favoriter/') + encodeURIComponent(id);
        history.replaceState(null, '', lastRouteHash);
        render();
        $('#view .variant-seg [aria-pressed="true"]').focus();
        return;
      }
      if (favAction.dataset.favAct === 'inc') setServings(favOpenId, Number(input.value) + 1);
      else if (favAction.dataset.favAct === 'dec') setServings(favOpenId, Number(input.value) - 1);
      else if (favAction.dataset.favAct === 'unit') { s.unit = favAction.dataset.unit; save(); }
      refreshRecipes();
      return;
    }
    const copyBtn = e.target.closest('[data-copy-fav]');
    if (copyBtn) {
      const drink = favDrink();
      try {
        await copyText(drinkAsText(drink, db.ingredients, servingsFor(drink.id), unit(), lang()));
        copyBtn.textContent = t(lang(), 'copied');
      } catch (err) {
        copyBtn.textContent = t(lang(), 'copy_failed');
      }
      setTimeout(() => { if (copyBtn.isConnected) copyBtn.textContent = t(lang(), 'copy_recipe'); }, 2500);
      return;
    }
    const favBtn = e.target.closest('[data-act="fav"]');
    if (favBtn) {
      const id = favBtn.dataset.id, favs = () => Array.from($('#view').querySelectorAll('.fav-row [data-act="fav"]')), at = favs().indexOf(favBtn);
      const index = state.favorites.indexOf(id);
      if (index >= 0) {
        state.favorites.splice(index, 1);
        showToast(t(lang(), 'toast_removed'), () => {
          if (!state.favorites.includes(id)) state.favorites.splice(index, 0, id);
          save();
          render();
        });
      } else state.favorites.push(id);
      save();
      render();
      const left = favs();
      if (at >= 0 && left.length) left[Math.min(at, left.length - 1)].focus({ preventScroll: true }); // the pressed row is gone
      return;
    }
    const row = e.target.closest('.fav-open');
    if (row) {
      favHistoryEntry = true;
      location.hash = '#/favoriter/' + encodeURIComponent(row.dataset.id);
    }
  });

  $('#view').addEventListener('submit', async e => {
    const form = e.target.closest('#emailForm, #pwForm, #forgotForm');
    if (!form) return;
    e.preventDefault();
    const errEl = $('#accError');
    errEl.hidden = true;
    const email = form.id === 'pwForm' ? '' : $('#accEmail').value.trim();
    try {
      await ensureFirebase();
      if (form.id === 'pwForm') { await fb.updatePassword(fbUser, $('#accNewPw').value); render(); }
      else if (form.id === 'forgotForm') {
        await fb.sendPasswordResetEmail(fb.auth, email);
        errEl.textContent = t(lang(), 'account_forgot_sent');
        errEl.hidden = false;
      }
      else if (accountMode === 'register') await fb.createUserWithEmailAndPassword(fb.auth, email, $('#accPw').value);
      else await fb.signInWithEmailAndPassword(fb.auth, email, $('#accPw').value);
    } catch (err) {
      showAccountError(err);
    }
  });

  // F2 save and F3 send
  $('#view').addEventListener('submit', async e => {
    const form = e.target.closest('#customForm, #suggestForm');
    if (!form) return;
    e.preventDefault();
    const f = new FormData(form), err = form.querySelector('.warn');
    const fail = key => { err.textContent = t(lang(), key); err.hidden = false; };
    if (form.id === 'customForm') {
      const id = form.dataset.id || 'egen-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
      const lines = Array.from(form.querySelectorAll('.custom-line')).map(row =>
        ({ amount: row.children[0].value, unit: row.children[1].value, name: row.children[2].value }));
      const drink = buildCustomDrink({ id, name: f.get('name'), glass: f.get('glass'), color: f.get('color'),
        method: f.get('method'), source: f.get('source'), lines }, db.ingredients);
      if (!drink.ingredients.length || drink.ingredients.some(l => 'ml' in l && !(l.ml > 0))) return fail('custom_need_line');
      // the Worker's limits (drink-rules.js): past them the drink would never reach the account
      if (!drink.name || !drink.method.en || drink.ingredients.length > 25 ||
        drink.ingredients.some(l => (l.ml || l.qty) > ('ml' in l || l.unit === 'gram' ? 2000 : 100))) return fail('custom_limits');
      putCustom(id, drink);
      location.replace('#/favoriter/' + id);
      return;
    }
    const drink = customDrinks().find(d => d.id === form.dataset.id), button = form.querySelector('[type="submit"]');
    button.disabled = true;
    const res = await authedFetch('/suggestions', { method: 'POST', body: JSON.stringify({
      drink, kind: f.get('kind') || 'new', similarTo: form.dataset.similar || null,
      source: f.get('source').trim() || null, displayName: f.get('displayName').trim() || null, consent: f.get('consent') === 'on',
    }) }).catch(() => null);
    button.disabled = false;
    if (!res || !res.ok) return fail(res && res.status === 429 ? 'suggest_limit' : 'suggest_failed');
    await loadMine().catch(() => {});
    render();
  });

  // <details> toggle does not bubble, so listen in the capture phase
  $('#view').addEventListener('toggle', e => {
    if (e.target.id === 'account') accountOpen = e.target.open;
    if (e.target.id === 'flaskorAll' && flaskorAllOpen !== e.target.open) { // the full bottle list is only built when asked for
      flaskorAllOpen = e.target.open;
      $('#homeFlaskor').innerHTML = flaskorMarkup();
    }
  }, true);

  $('#view').addEventListener('change', e => { // own-drink form: the preview follows the picked glass and colour
    const form = e.target.closest('#customForm');
    if (!form || !e.target.matches('[name=glass],[name=color]')) return;
    $('#customArt').innerHTML = artMarkup({ custom: true, glass: form.elements.glass.value, color: form.elements.color.value });
    wireArt($('#customArt .cocktail-art'));
  });
  $('#view').addEventListener('change', e => {
    const control = e.target.closest('[data-servings]');
    if (!control) return;
    setServings(control.dataset.id, control.value);
    refreshRecipes();
  });

  $('#view').addEventListener('keydown', e => {
    if (e.key === 'Enter' && e.target.matches('[data-servings]')) {
      e.preventDefault();
      e.target.blur();
    }
  });

  $('#view').addEventListener('change', e => {
    const control = e.target.closest('[data-fav-ing]');
    if (!control) return;
    if (control.checked) favChecked.add(control.dataset.favIng);
    else favChecked.delete(control.dataset.favIng);
    control.closest('.fav-ing-row').classList.toggle('done', control.checked);
  });

  $('#view').addEventListener('change', e => {
    const control = e.target.closest('[data-filter]');
    if (!control) return;
    if (control.dataset.filter === 'bar') state.settings.filters.bar = control.checked;
    if (control.dataset.filter === 'alcohol-free') state.settings.filters.alcoholFree = control.checked;
    if (control.dataset.filter === 'punch') state.settings.filters.punch = control.checked;
    if (control.dataset.filter === 'base') state.settings.filters.base = control.value || null;
    if (control.dataset.filter === 'makeable') makeableOnly = control.checked;
    deckQueue = null;
    flippedId = null;
    save();
    render();
  });

  $('#view').addEventListener('change', e => {
    const control = e.target.closest('[data-pantry]');
    if (!control) return;
    // only the person's own mark changes; what a Flaskor bottle gives is not theirs to tick off here
    markHome(control.dataset.pantry, control.checked);
  });

  $('#view').addEventListener('click', e => {
    const chip = e.target.closest('[data-home-chip]'), remove = e.target.closest('[data-home-remove]'), country = e.target.closest('[data-country]'), act = e.target.closest('[data-flaskor]');
    // the drink's own Back button returns here, as from every other list; a click that opens a new tab stays put
    if (e.target.closest('.pantry-almost-row') && !e.ctrlKey && !e.metaKey && !e.shiftKey) favHistoryEntry = true;
    else if (chip) markHome(chip.dataset.homeChip, !state.home.have.includes(chip.dataset.homeChip));
    else if (remove) {
      markHome(remove.dataset.homeRemove, false);
      ($('#homeHave .fav-remove') || $('[data-home-add]')).focus(); // the pressed button is gone
    } else if (e.target.closest('[data-home-add]')) {
      $('#pantrySearch').scrollIntoView({ block: 'center' });
      $('#pantrySearch').focus();
    } else if (country) {
      state.home.country = country.dataset.country;
      save();
      $('#homeShop').innerHTML = shopMarkup();
      if ($('#homeNext')) $('#homeNext').innerHTML = bestMarkup();
      $(`#homeShop [data-country="${state.home.country}"]`).focus();
    } else if (act) {
      const what = act.dataset.flaskor;
      if (what === 'refresh') refreshFlaskor(true);
      else if (what === 'unlink') unlinkFlaskor();
      else if (what === 'link') linkFlaskor(flaskorCode);
      else { flaskorCode = ''; patchHome(); }
    }
  });
  $('#view').addEventListener('submit', e => {
    if (e.target.id !== 'flaskorForm') return;
    e.preventDefault();
    linkFlaskor(e.target.elements.code.value.trim().replace(/^.*\//, '')); // a pasted link works as well as the bare code
  });
  $('#view').addEventListener('change', e => {
    const pick = e.target.closest('[data-flaskor-pick]');
    if (!pick) return;
    if (pick.value === 'auto') delete state.home.picks[pick.dataset.flaskorPick];
    else state.home.picks[pick.dataset.flaskorPick] = pick.value;
    save();
    patchHome();
  });

  $('#view').addEventListener('click', e => {
    if (e.target.closest('[data-can-all]')) {
      canAll = !canAll;
      patchCan();
      $('#homeCan [data-can-all]').focus();
    }
    if (!e.target.closest('[data-almost-all]')) return;
    almostAll = !almostAll;
    $('#pantryAlmost').innerHTML = pantryAlmostMarkup();
    $('#pantryAlmost [data-almost-all]').focus();
  });

  $('#view').addEventListener('change', e => {
    const control = e.target.closest('[data-settings-act^="wheel-"]');
    if (!control) return;
    state.settings[control.dataset.settingsAct === 'wheel-labels' ? 'wheelLabels' : 'wheelFavoritesOnly'] = control.checked;
    save();
  });

  $('#view').addEventListener('click', e => {
    const button = e.target.closest('[data-wheel-extra]');
    if (!button) return;
    const id = button.dataset.wheelExtra, on = !state.settings.wheelExtras.includes(id);
    state.settings.wheelExtras = on ? state.settings.wheelExtras.concat(id) : state.settings.wheelExtras.filter(x => x !== id);
    button.classList.toggle('active', on);
    button.setAttribute('aria-pressed', String(on));
    save();
  });

  $('#view').addEventListener('input', e => {
    if (e.target.id === 'pantrySearch') {
      pantryQuery = e.target.value;
      filterPantry();
    }
    const control = e.target.closest('#searchInput');
    if (!control) return;
    searchQuery = control.value;
    const list = $('#searchResults'); // T13: the input is never replaced, so focus and caret stay put
    list.innerHTML = searchResults();
    list.querySelectorAll('.cocktail-art').forEach(wireArt);
  });

  $('#wheelLayer').addEventListener('click', e => {
    const mood = e.target.closest('[data-wheel-mood]');
    if (mood) return selectWheelMood(Number(mood.dataset.wheelMood));
    const recipe = e.target.closest('.fav-open');
    if (recipe) {
      favHistoryEntry = true;
      location.hash = '#/favoriter/' + encodeURIComponent(recipe.dataset.id);
      return;
    }
    const action = e.target.closest('[data-wheel-act]');
    const act = action && action.dataset.wheelAct;
    if (act === 'spin') spinWheel();
    else if (act === 'back') closeWheel();
    else if (act === 'change') { // show the picker again in the result card's place
      wheelPicker = true;
      $('#wheelPanel').innerHTML = wheelPanelMarkup();
      $('#wheelPanel [aria-pressed="true"]').focus();
    } else if (act === 'sound') {
      wheelMuted = !wheelMuted;
      action.textContent = t(lang(), wheelMuted ? 'wheel_sound_off' : 'wheel_sound_on');
      action.setAttribute('aria-pressed', String(!wheelMuted));
    }
  });
  $('#wheelEntry').addEventListener('click', e => {
    if (e.currentTarget.getAttribute('aria-disabled') === 'true') e.preventDefault();
    else wheelOpenedFromHome = true;
  });
  if (localStorage.getItem(AUTH_KEY)) ensureFirebase().catch(() => {});
  $('#searchEntry').addEventListener('click', () => { searchFromApp = true; });
  window.addEventListener('hashchange', renderRoute);
  // another tab saved: take its version in, or this tab's next save would undo it. Nothing is written here.
  window.addEventListener('storage', e => {
    if (e.key === KEY && e.newValue) {
      const filters = JSON.stringify(state.settings.filters);
      state = normalizeState(JSON.parse(e.newValue), lang());
      haveMemo = null;
      if (JSON.stringify(state.settings.filters) !== filters) deckQueue = flippedId = null;
    } else if (e.key === CUSTOM_KEY) {
      custom = readCustom(CUSTOM_KEY);
      if (db) applyCustom();
    } else {
      if (syncUid && e.key === syncKey(syncUid)) restoreSync(syncUid); // or a removal here would be merged against the old base and undone
      return;
    }
    render();
  });
  window.addEventListener('keydown', e => {
    const dir = swipeDirectionForKey(e.key);
    if (!dir || e.defaultPrevented || e.repeat || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    const target = e.target instanceof Element ? e.target : null;
    if (target && target.closest('button, input, select, textarea, a, [contenteditable="true"]')) return;
    if (!$('#wheelLayer').hidden) return; // the deck under the wheel layer never swipes
    const card = $('#deck .card[data-depth="0"]');
    if (!card || card.dataset.leaving) return;
    e.preventDefault();
    flyOff(card, dir, 0);
  });
  render();
})();
