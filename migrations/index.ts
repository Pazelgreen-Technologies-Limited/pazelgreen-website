import * as migration_20261107_102000_foundation from './20261107_102000_foundation';
import * as migration_20261107_102100_last_admin_guard from './20261107_102100_last_admin_guard';
import * as migration_20261114_120000_initial_password from './20261114_120000_initial_password';
import * as migration_20261114_174542_company_settings_and_page_seo from './20261114_174542_company_settings_and_page_seo';
import * as migration_20261114_191532_blog_posts_and_categories from './20261114_191532_blog_posts_and_categories';
import * as migration_20261114_201626_careers from './20261114_201626_careers';
import * as migration_20261115_085557 from './20261115_085557';
import * as migration_20261115_092113_faqs from './20261115_092113_faqs';
import * as migration_20261115_092830_announcements from './20261115_092830_announcements';
import * as migration_20261115_094339_legal_pages from './20261115_094339_legal_pages';
import * as migration_20261119_192433_staff_section_permissions from './20261119_192433_staff_section_permissions';
import * as migration_20261120_080016_s3_upload_storage from './20261120_080016_s3_upload_storage';
import * as migration_20261209_154842_readable_user_attribution from './20261209_154842_readable_user_attribution';

export const migrations = [
  {
    up: migration_20261107_102000_foundation.up,
    down: migration_20261107_102000_foundation.down,
    name: '20261107_102000_foundation',
  },
  {
    up: migration_20261107_102100_last_admin_guard.up,
    down: migration_20261107_102100_last_admin_guard.down,
    name: '20261107_102100_last_admin_guard',
  },
  {
    up: migration_20261114_120000_initial_password.up,
    down: migration_20261114_120000_initial_password.down,
    name: '20261114_120000_initial_password',
  },
  {
    up: migration_20261114_174542_company_settings_and_page_seo.up,
    down: migration_20261114_174542_company_settings_and_page_seo.down,
    name: '20261114_174542_company_settings_and_page_seo',
  },
  {
    up: migration_20261114_191532_blog_posts_and_categories.up,
    down: migration_20261114_191532_blog_posts_and_categories.down,
    name: '20261114_191532_blog_posts_and_categories',
  },
  {
    up: migration_20261114_201626_careers.up,
    down: migration_20261114_201626_careers.down,
    name: '20261114_201626_careers',
  },
  {
    up: migration_20261115_085557.up,
    down: migration_20261115_085557.down,
    name: '20261115_085557',
  },
  {
    up: migration_20261115_092113_faqs.up,
    down: migration_20261115_092113_faqs.down,
    name: '20261115_092113_faqs',
  },
  {
    up: migration_20261115_092830_announcements.up,
    down: migration_20261115_092830_announcements.down,
    name: '20261115_092830_announcements',
  },
  {
    up: migration_20261115_094339_legal_pages.up,
    down: migration_20261115_094339_legal_pages.down,
    name: '20261115_094339_legal_pages',
  },
  {
    up: migration_20261119_192433_staff_section_permissions.up,
    down: migration_20261119_192433_staff_section_permissions.down,
    name: '20261119_192433_staff_section_permissions',
  },
  {
    up: migration_20261120_080016_s3_upload_storage.up,
    down: migration_20261120_080016_s3_upload_storage.down,
    name: '20261120_080016_s3_upload_storage',
  },
  {
    up: migration_20261209_154842_readable_user_attribution.up,
    down: migration_20261209_154842_readable_user_attribution.down,
    name: '20261209_154842_readable_user_attribution'
  },
];
