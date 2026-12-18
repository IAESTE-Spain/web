import * as migration_20260924_173222_initial from './20260924_173222_initial';
import * as migration_20260925_165257_drop_stat_sources from './20260925_165257_drop_stat_sources';
import * as migration_20260925_184115_add_experience_role from './20260925_184115_add_experience_role';
import * as migration_20261008_210149_committee_scoping from './20261008_210149_committee_scoping';
import * as migration_20261008_211819_committee_sites from './20261008_211819_committee_sites';
import * as migration_20261008_224601_also_on_national from './20261008_224601_also_on_national';
import * as migration_20261009_225202_add_catalan from './20261009_225202_add_catalan';
import * as migration_20261010_004247_guard_committee_sites from './20261010_004247_guard_committee_sites';
import * as migration_20261010_004321_drop_committee_site_slots from './20261010_004321_drop_committee_site_slots';
import * as migration_20261010_004557_committee_sections from './20261010_004557_committee_sections';
import * as migration_20261010_013513_committee_logos from './20261010_013513_committee_logos';
import * as migration_20261020_214455_brand from './20261020_214455_brand';
import * as migration_20261020_225240_cookie_banner from './20261020_225240_cookie_banner';
import * as migration_20261021_231853_brand_typeface from './20261021_231853_brand_typeface';
import * as migration_20261022_002027_brand_covers from './20261022_002027_brand_covers';
import * as migration_20261022_210801_agent_api_keys from './20261022_210801_agent_api_keys';
import * as migration_20261207_171748_cocon from './20261207_171748_cocon';
import * as migration_20261209_154816_cocon_hero_cta from './20261209_154816_cocon_hero_cta';
import * as migration_20261209_173549_cocon_team_members from './20261209_173549_cocon_team_members';
import * as migration_20261209_185729_cocon_link from './20261209_185729_cocon_link';
import * as migration_20261209_193645_cocon_trust_contact from './20261209_193645_cocon_trust_contact';
import * as migration_20261209_195352_cocon_trust_card from './20261209_195352_cocon_trust_card';
import * as migration_20261209_234929_cocon_structured_sections from './20261209_234929_cocon_structured_sections';
import * as migration_20261211_030315_legal_cookies from './20261211_030315_legal_cookies';
import * as migration_20261211_161959_experience_kind from './20261211_161959_experience_kind';
import * as migration_20261211_170932_cocon_page_images from './20261211_170932_cocon_page_images';
import * as migration_20261211_195816_payload_3_95_schema from './20261211_195816_payload_3_95_schema';
import * as migration_20261211_203100_20261212_222605_committee_form_and_faq_sections from './20261211_203100_20261212_222605_committee_form_and_faq_sections';
import * as migration_20261211_203101_content_starting_content from './20261211_203101_content_starting_content';

export const migrations = [
  {
    up: migration_20260924_173222_initial.up,
    down: migration_20260924_173222_initial.down,
    name: '20260924_173222_initial',
  },
  {
    up: migration_20260925_165257_drop_stat_sources.up,
    down: migration_20260925_165257_drop_stat_sources.down,
    name: '20260925_165257_drop_stat_sources',
  },
  {
    up: migration_20260925_184115_add_experience_role.up,
    down: migration_20260925_184115_add_experience_role.down,
    name: '20260925_184115_add_experience_role',
  },
  {
    up: migration_20261008_210149_committee_scoping.up,
    down: migration_20261008_210149_committee_scoping.down,
    name: '20261008_210149_committee_scoping',
  },
  {
    up: migration_20261008_211819_committee_sites.up,
    down: migration_20261008_211819_committee_sites.down,
    name: '20261008_211819_committee_sites',
  },
  {
    up: migration_20261008_224601_also_on_national.up,
    down: migration_20261008_224601_also_on_national.down,
    name: '20261008_224601_also_on_national',
  },
  {
    up: migration_20261009_225202_add_catalan.up,
    down: migration_20261009_225202_add_catalan.down,
    name: '20261009_225202_add_catalan',
  },
  {
    up: migration_20261010_004247_guard_committee_sites.up,
    down: migration_20261010_004247_guard_committee_sites.down,
    name: '20261010_004247_guard_committee_sites',
  },
  {
    up: migration_20261010_004321_drop_committee_site_slots.up,
    down: migration_20261010_004321_drop_committee_site_slots.down,
    name: '20261010_004321_drop_committee_site_slots',
  },
  {
    up: migration_20261010_004557_committee_sections.up,
    down: migration_20261010_004557_committee_sections.down,
    name: '20261010_004557_committee_sections',
  },
  {
    up: migration_20261010_013513_committee_logos.up,
    down: migration_20261010_013513_committee_logos.down,
    name: '20261010_013513_committee_logos',
  },
  {
    up: migration_20261020_214455_brand.up,
    down: migration_20261020_214455_brand.down,
    name: '20261020_214455_brand',
  },
  {
    up: migration_20261020_225240_cookie_banner.up,
    down: migration_20261020_225240_cookie_banner.down,
    name: '20261020_225240_cookie_banner',
  },
  {
    up: migration_20261021_231853_brand_typeface.up,
    down: migration_20261021_231853_brand_typeface.down,
    name: '20261021_231853_brand_typeface',
  },
  {
    up: migration_20261022_002027_brand_covers.up,
    down: migration_20261022_002027_brand_covers.down,
    name: '20261022_002027_brand_covers',
  },
  {
    up: migration_20261022_210801_agent_api_keys.up,
    down: migration_20261022_210801_agent_api_keys.down,
    name: '20261022_210801_agent_api_keys',
  },
  {
    up: migration_20261207_171748_cocon.up,
    down: migration_20261207_171748_cocon.down,
    name: '20261207_171748_cocon',
  },
  {
    up: migration_20261209_154816_cocon_hero_cta.up,
    down: migration_20261209_154816_cocon_hero_cta.down,
    name: '20261209_154816_cocon_hero_cta',
  },
  {
    up: migration_20261209_173549_cocon_team_members.up,
    down: migration_20261209_173549_cocon_team_members.down,
    name: '20261209_173549_cocon_team_members',
  },
  {
    up: migration_20261209_185729_cocon_link.up,
    down: migration_20261209_185729_cocon_link.down,
    name: '20261209_185729_cocon_link',
  },
  {
    up: migration_20261209_193645_cocon_trust_contact.up,
    down: migration_20261209_193645_cocon_trust_contact.down,
    name: '20261209_193645_cocon_trust_contact',
  },
  {
    up: migration_20261209_195352_cocon_trust_card.up,
    down: migration_20261209_195352_cocon_trust_card.down,
    name: '20261209_195352_cocon_trust_card',
  },
  {
    up: migration_20261209_234929_cocon_structured_sections.up,
    down: migration_20261209_234929_cocon_structured_sections.down,
    name: '20261209_234929_cocon_structured_sections',
  },
  {
    up: migration_20261211_030315_legal_cookies.up,
    down: migration_20261211_030315_legal_cookies.down,
    name: '20261211_030315_legal_cookies',
  },
  {
    up: migration_20261211_161959_experience_kind.up,
    down: migration_20261211_161959_experience_kind.down,
    name: '20261211_161959_experience_kind',
  },
  {
    up: migration_20261211_170932_cocon_page_images.up,
    down: migration_20261211_170932_cocon_page_images.down,
    name: '20261211_170932_cocon_page_images',
  },
  {
    up: migration_20261211_195816_payload_3_95_schema.up,
    down: migration_20261211_195816_payload_3_95_schema.down,
    name: '20261211_195816_payload_3_95_schema',
  },
  {
    up: migration_20261211_203100_20261212_222605_committee_form_and_faq_sections.up,
    down: migration_20261211_203100_20261212_222605_committee_form_and_faq_sections.down,
    name: '20261211_203100_20261212_222605_committee_form_and_faq_sections',
  },
  {
    up: migration_20261211_203101_content_starting_content.up,
    down: migration_20261211_203101_content_starting_content.down,
    name: '20261211_203101_content_starting_content'
  },
];
