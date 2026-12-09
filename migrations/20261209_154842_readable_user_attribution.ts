import { sql, type MigrateUpArgs, type MigrateDownArgs } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "users" ALTER COLUMN "name" DROP NOT NULL;
  ALTER TABLE "invitations" ALTER COLUMN "name" DROP NOT NULL;
  ALTER TABLE "users" ADD COLUMN "display_name" varchar;
  ALTER TABLE "invitations" ADD COLUMN "invitee_display" varchar;
  ALTER TABLE "invitations" ADD COLUMN "invited_by_display" varchar;
  ALTER TABLE "audit_events" ADD COLUMN "subject_display" varchar;
  ALTER TABLE "audit_events" ADD COLUMN "actor_display" varchar;
  ALTER TABLE "media" ADD COLUMN "created_by_display" varchar;
  ALTER TABLE "media" ADD COLUMN "modified_by_display" varchar;
  ALTER TABLE "media" ADD COLUMN "reviewed_by_display" varchar;
  ALTER TABLE "media" ADD COLUMN "published_by_display" varchar;
  ALTER TABLE "_media_v" ADD COLUMN "version_created_by_display" varchar;
  ALTER TABLE "_media_v" ADD COLUMN "version_modified_by_display" varchar;
  ALTER TABLE "_media_v" ADD COLUMN "version_reviewed_by_display" varchar;
  ALTER TABLE "_media_v" ADD COLUMN "version_published_by_display" varchar;
  ALTER TABLE "categories" ADD COLUMN "created_by_display" varchar;
  ALTER TABLE "categories" ADD COLUMN "modified_by_display" varchar;
  ALTER TABLE "categories" ADD COLUMN "reviewed_by_display" varchar;
  ALTER TABLE "categories" ADD COLUMN "published_by_display" varchar;
  ALTER TABLE "_categories_v" ADD COLUMN "version_created_by_display" varchar;
  ALTER TABLE "_categories_v" ADD COLUMN "version_modified_by_display" varchar;
  ALTER TABLE "_categories_v" ADD COLUMN "version_reviewed_by_display" varchar;
  ALTER TABLE "_categories_v" ADD COLUMN "version_published_by_display" varchar;
  ALTER TABLE "posts" ADD COLUMN "created_by_display" varchar;
  ALTER TABLE "posts" ADD COLUMN "modified_by_display" varchar;
  ALTER TABLE "posts" ADD COLUMN "reviewed_by_display" varchar;
  ALTER TABLE "posts" ADD COLUMN "published_by_display" varchar;
  ALTER TABLE "_posts_v" ADD COLUMN "version_created_by_display" varchar;
  ALTER TABLE "_posts_v" ADD COLUMN "version_modified_by_display" varchar;
  ALTER TABLE "_posts_v" ADD COLUMN "version_reviewed_by_display" varchar;
  ALTER TABLE "_posts_v" ADD COLUMN "version_published_by_display" varchar;
  ALTER TABLE "employment_types" ADD COLUMN "created_by_display" varchar;
  ALTER TABLE "employment_types" ADD COLUMN "modified_by_display" varchar;
  ALTER TABLE "employment_types" ADD COLUMN "reviewed_by_display" varchar;
  ALTER TABLE "employment_types" ADD COLUMN "published_by_display" varchar;
  ALTER TABLE "_employment_types_v" ADD COLUMN "version_created_by_display" varchar;
  ALTER TABLE "_employment_types_v" ADD COLUMN "version_modified_by_display" varchar;
  ALTER TABLE "_employment_types_v" ADD COLUMN "version_reviewed_by_display" varchar;
  ALTER TABLE "_employment_types_v" ADD COLUMN "version_published_by_display" varchar;
  ALTER TABLE "departments" ADD COLUMN "created_by_display" varchar;
  ALTER TABLE "departments" ADD COLUMN "modified_by_display" varchar;
  ALTER TABLE "departments" ADD COLUMN "reviewed_by_display" varchar;
  ALTER TABLE "departments" ADD COLUMN "published_by_display" varchar;
  ALTER TABLE "_departments_v" ADD COLUMN "version_created_by_display" varchar;
  ALTER TABLE "_departments_v" ADD COLUMN "version_modified_by_display" varchar;
  ALTER TABLE "_departments_v" ADD COLUMN "version_reviewed_by_display" varchar;
  ALTER TABLE "_departments_v" ADD COLUMN "version_published_by_display" varchar;
  ALTER TABLE "position_codes" ADD COLUMN "created_by_display" varchar;
  ALTER TABLE "position_codes" ADD COLUMN "modified_by_display" varchar;
  ALTER TABLE "position_codes" ADD COLUMN "reviewed_by_display" varchar;
  ALTER TABLE "position_codes" ADD COLUMN "published_by_display" varchar;
  ALTER TABLE "_position_codes_v" ADD COLUMN "version_created_by_display" varchar;
  ALTER TABLE "_position_codes_v" ADD COLUMN "version_modified_by_display" varchar;
  ALTER TABLE "_position_codes_v" ADD COLUMN "version_reviewed_by_display" varchar;
  ALTER TABLE "_position_codes_v" ADD COLUMN "version_published_by_display" varchar;
  ALTER TABLE "jobs" ADD COLUMN "created_by_display" varchar;
  ALTER TABLE "jobs" ADD COLUMN "modified_by_display" varchar;
  ALTER TABLE "jobs" ADD COLUMN "reviewed_by_display" varchar;
  ALTER TABLE "jobs" ADD COLUMN "published_by_display" varchar;
  ALTER TABLE "_jobs_v" ADD COLUMN "version_created_by_display" varchar;
  ALTER TABLE "_jobs_v" ADD COLUMN "version_modified_by_display" varchar;
  ALTER TABLE "_jobs_v" ADD COLUMN "version_reviewed_by_display" varchar;
  ALTER TABLE "_jobs_v" ADD COLUMN "version_published_by_display" varchar;
  ALTER TABLE "hiring_history" ADD COLUMN "actor_display" varchar;
  ALTER TABLE "hiring_history" ADD COLUMN "assignee_display" varchar;
  ALTER TABLE "faqs" ADD COLUMN "created_by_display" varchar;
  ALTER TABLE "faqs" ADD COLUMN "modified_by_display" varchar;
  ALTER TABLE "faqs" ADD COLUMN "reviewed_by_display" varchar;
  ALTER TABLE "faqs" ADD COLUMN "published_by_display" varchar;
  ALTER TABLE "_faqs_v" ADD COLUMN "version_created_by_display" varchar;
  ALTER TABLE "_faqs_v" ADD COLUMN "version_modified_by_display" varchar;
  ALTER TABLE "_faqs_v" ADD COLUMN "version_reviewed_by_display" varchar;
  ALTER TABLE "_faqs_v" ADD COLUMN "version_published_by_display" varchar;
  ALTER TABLE "announcements" ADD COLUMN "created_by_display" varchar;
  ALTER TABLE "announcements" ADD COLUMN "modified_by_display" varchar;
  ALTER TABLE "announcements" ADD COLUMN "reviewed_by_display" varchar;
  ALTER TABLE "announcements" ADD COLUMN "published_by_display" varchar;
  ALTER TABLE "_announcements_v" ADD COLUMN "version_created_by_display" varchar;
  ALTER TABLE "_announcements_v" ADD COLUMN "version_modified_by_display" varchar;
  ALTER TABLE "_announcements_v" ADD COLUMN "version_reviewed_by_display" varchar;
  ALTER TABLE "_announcements_v" ADD COLUMN "version_published_by_display" varchar;
  ALTER TABLE "legal_pages" ADD COLUMN "created_by_display" varchar;
  ALTER TABLE "legal_pages" ADD COLUMN "modified_by_display" varchar;
  ALTER TABLE "legal_pages" ADD COLUMN "reviewed_by_display" varchar;
  ALTER TABLE "legal_pages" ADD COLUMN "published_by_display" varchar;
  ALTER TABLE "_legal_pages_v" ADD COLUMN "version_created_by_display" varchar;
  ALTER TABLE "_legal_pages_v" ADD COLUMN "version_modified_by_display" varchar;
  ALTER TABLE "_legal_pages_v" ADD COLUMN "version_reviewed_by_display" varchar;
  ALTER TABLE "_legal_pages_v" ADD COLUMN "version_published_by_display" varchar;
  ALTER TABLE "company_settings" ADD COLUMN "created_by_display" varchar;
  ALTER TABLE "company_settings" ADD COLUMN "modified_by_display" varchar;
  ALTER TABLE "company_settings" ADD COLUMN "reviewed_by_display" varchar;
  ALTER TABLE "company_settings" ADD COLUMN "published_by_display" varchar;
  ALTER TABLE "_company_settings_v" ADD COLUMN "version_created_by_display" varchar;
  ALTER TABLE "_company_settings_v" ADD COLUMN "version_modified_by_display" varchar;
  ALTER TABLE "_company_settings_v" ADD COLUMN "version_reviewed_by_display" varchar;
  ALTER TABLE "_company_settings_v" ADD COLUMN "version_published_by_display" varchar;
  ALTER TABLE "page_seo" ADD COLUMN "created_by_display" varchar;
  ALTER TABLE "page_seo" ADD COLUMN "modified_by_display" varchar;
  ALTER TABLE "page_seo" ADD COLUMN "reviewed_by_display" varchar;
  ALTER TABLE "page_seo" ADD COLUMN "published_by_display" varchar;
  ALTER TABLE "_page_seo_v" ADD COLUMN "version_created_by_display" varchar;
  ALTER TABLE "_page_seo_v" ADD COLUMN "version_modified_by_display" varchar;
  ALTER TABLE "_page_seo_v" ADD COLUMN "version_reviewed_by_display" varchar;
  ALTER TABLE "_page_seo_v" ADD COLUMN "version_published_by_display" varchar;
  ALTER TABLE "recruitment_settings" ADD COLUMN "created_by_display" varchar;
  ALTER TABLE "recruitment_settings" ADD COLUMN "modified_by_display" varchar;
  ALTER TABLE "recruitment_settings" ADD COLUMN "reviewed_by_display" varchar;
  ALTER TABLE "recruitment_settings" ADD COLUMN "published_by_display" varchar;
  ALTER TABLE "_recruitment_settings_v" ADD COLUMN "version_created_by_display" varchar;
  ALTER TABLE "_recruitment_settings_v" ADD COLUMN "version_modified_by_display" varchar;
  ALTER TABLE "_recruitment_settings_v" ADD COLUMN "version_reviewed_by_display" varchar;
  ALTER TABLE "_recruitment_settings_v" ADD COLUMN "version_published_by_display" varchar;

  UPDATE "users" SET "display_name" = COALESCE(NULLIF(BTRIM("name"), ''), NULLIF(BTRIM("email"), ''), 'Unnamed user');
  UPDATE "invitations" SET "invitee_display" = CASE WHEN NULLIF(BTRIM("name"), '') IS NULL THEN "email" ELSE BTRIM("name") || ' (' || "email" || ')' END;
  UPDATE "invitations" AS invitation SET "invited_by_display" = COALESCE(user_record."display_name", 'Former user (ID ' || invitation."invited_by" || ')')
    FROM "users" AS user_record WHERE invitation."invited_by" = user_record."id"::text;
  UPDATE "invitations" SET "invited_by_display" = 'Former user (ID ' || "invited_by" || ')'
    WHERE "invited_by_display" IS NULL AND NULLIF("invited_by", '') IS NOT NULL;

  UPDATE "audit_events" AS event SET "actor_display" = COALESCE(user_record."display_name", 'Former user (ID ' || event."actor" || ')')
    FROM "users" AS user_record WHERE event."actor" = user_record."id"::text;
  UPDATE "audit_events" SET "actor_display" = CASE WHEN "actor" = 'system' THEN 'System' ELSE 'Former user (ID ' || "actor" || ')' END
    WHERE "actor_display" IS NULL;
  UPDATE "audit_events" AS event SET "subject_display" = COALESCE(user_record."display_name", 'Former user (ID ' || split_part(event."subject", ':', 2) || ')')
    FROM "users" AS user_record WHERE event."subject" LIKE 'users:%' AND split_part(event."subject", ':', 2) = user_record."id"::text;
  UPDATE "audit_events" SET "subject_display" = 'Former user (ID ' || split_part("subject", ':', 2) || ')'
    WHERE "subject_display" IS NULL AND "subject" LIKE 'users:%';
  UPDATE "audit_events" SET "subject_display" = CASE split_part("subject", ':', 1)
    WHEN 'invitations' THEN 'Invitation'
    WHEN 'users' THEN 'User'
    WHEN 'globals' THEN 'Website settings'
    WHEN 'posts' THEN 'Blog post'
    WHEN 'categories' THEN 'Blog category'
    WHEN 'media' THEN 'Media item'
    WHEN 'jobs' THEN 'Job advert'
    WHEN 'faqs' THEN 'FAQ'
    WHEN 'announcements' THEN 'Announcement'
    WHEN 'legal-pages' THEN 'Legal page'
    ELSE 'CMS record' END WHERE "subject_display" IS NULL;

  UPDATE "hiring_history" AS history SET "actor_display" = COALESCE(user_record."display_name", 'Former user (ID ' || history."actor" || ')')
    FROM "users" AS user_record WHERE history."actor" = user_record."id"::text;
  UPDATE "hiring_history" SET "actor_display" = CASE WHEN "actor" = 'system' THEN 'System' ELSE 'Former user (ID ' || "actor" || ')' END
    WHERE "actor_display" IS NULL;
  UPDATE "hiring_history" AS history SET "assignee_display" = COALESCE(user_record."display_name", 'Former user (ID ' || history."assignee" || ')')
    FROM "users" AS user_record WHERE NULLIF(history."assignee", '') = user_record."id"::text;
  UPDATE "hiring_history" SET "assignee_display" = CASE WHEN NULLIF("assignee", '') IS NULL THEN 'Unassigned' ELSE 'Former user (ID ' || "assignee" || ')' END
    WHERE "assignee_display" IS NULL;

  DO $$ DECLARE table_name text; id_field text; display_field text; BEGIN
    FOREACH table_name IN ARRAY ARRAY['media','categories','posts','employment_types','departments','position_codes','jobs','faqs','announcements','legal_pages','company_settings','page_seo','recruitment_settings'] LOOP
      FOREACH id_field IN ARRAY ARRAY['created_by','modified_by','reviewed_by','published_by'] LOOP
        display_field := id_field || '_display';
        EXECUTE format('UPDATE %I AS item SET %I = COALESCE(user_record.display_name, ''Former user (ID '' || item.%I || '')'') FROM users AS user_record WHERE item.%I = user_record.id::text', table_name, display_field, id_field, id_field);
        EXECUTE format('UPDATE %I AS item SET %I = ''Former user (ID '' || item.%I || '')'' WHERE item.%I IS NOT NULL AND item.%I IS NULL', table_name, display_field, id_field, id_field, display_field);
      END LOOP;
    END LOOP;
    FOREACH table_name IN ARRAY ARRAY['_media_v','_categories_v','_posts_v','_employment_types_v','_departments_v','_position_codes_v','_jobs_v','_faqs_v','_announcements_v','_legal_pages_v','_company_settings_v','_page_seo_v','_recruitment_settings_v'] LOOP
      FOREACH id_field IN ARRAY ARRAY['version_created_by','version_modified_by','version_reviewed_by','version_published_by'] LOOP
        display_field := id_field || '_display';
        EXECUTE format('UPDATE %I AS item SET %I = COALESCE(user_record.display_name, ''Former user (ID '' || item.%I || '')'') FROM users AS user_record WHERE item.%I = user_record.id::text', table_name, display_field, id_field, id_field);
        EXECUTE format('UPDATE %I AS item SET %I = ''Former user (ID '' || item.%I || '')'' WHERE item.%I IS NOT NULL AND item.%I IS NULL', table_name, display_field, id_field, id_field, display_field);
      END LOOP;
    END LOOP;
  END $$;

  ALTER TABLE "audit_events" ALTER COLUMN "subject_display" SET NOT NULL;
  ALTER TABLE "audit_events" ALTER COLUMN "actor_display" SET NOT NULL;
  ALTER TABLE "hiring_history" ALTER COLUMN "actor_display" SET NOT NULL;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   UPDATE "users" SET "name" = COALESCE(NULLIF(BTRIM("name"), ''), NULLIF(BTRIM("email"), ''), 'Former user');
  UPDATE "invitations" SET "name" = COALESCE(NULLIF(BTRIM("name"), ''), NULLIF(BTRIM("email"), ''), 'Former invitee');
   ALTER TABLE "users" ALTER COLUMN "name" SET NOT NULL;
  ALTER TABLE "invitations" ALTER COLUMN "name" SET NOT NULL;
  ALTER TABLE "users" DROP COLUMN "display_name";
  ALTER TABLE "invitations" DROP COLUMN "invitee_display";
  ALTER TABLE "invitations" DROP COLUMN "invited_by_display";
  ALTER TABLE "audit_events" DROP COLUMN "subject_display";
  ALTER TABLE "audit_events" DROP COLUMN "actor_display";
  ALTER TABLE "media" DROP COLUMN "created_by_display";
  ALTER TABLE "media" DROP COLUMN "modified_by_display";
  ALTER TABLE "media" DROP COLUMN "reviewed_by_display";
  ALTER TABLE "media" DROP COLUMN "published_by_display";
  ALTER TABLE "_media_v" DROP COLUMN "version_created_by_display";
  ALTER TABLE "_media_v" DROP COLUMN "version_modified_by_display";
  ALTER TABLE "_media_v" DROP COLUMN "version_reviewed_by_display";
  ALTER TABLE "_media_v" DROP COLUMN "version_published_by_display";
  ALTER TABLE "categories" DROP COLUMN "created_by_display";
  ALTER TABLE "categories" DROP COLUMN "modified_by_display";
  ALTER TABLE "categories" DROP COLUMN "reviewed_by_display";
  ALTER TABLE "categories" DROP COLUMN "published_by_display";
  ALTER TABLE "_categories_v" DROP COLUMN "version_created_by_display";
  ALTER TABLE "_categories_v" DROP COLUMN "version_modified_by_display";
  ALTER TABLE "_categories_v" DROP COLUMN "version_reviewed_by_display";
  ALTER TABLE "_categories_v" DROP COLUMN "version_published_by_display";
  ALTER TABLE "posts" DROP COLUMN "created_by_display";
  ALTER TABLE "posts" DROP COLUMN "modified_by_display";
  ALTER TABLE "posts" DROP COLUMN "reviewed_by_display";
  ALTER TABLE "posts" DROP COLUMN "published_by_display";
  ALTER TABLE "_posts_v" DROP COLUMN "version_created_by_display";
  ALTER TABLE "_posts_v" DROP COLUMN "version_modified_by_display";
  ALTER TABLE "_posts_v" DROP COLUMN "version_reviewed_by_display";
  ALTER TABLE "_posts_v" DROP COLUMN "version_published_by_display";
  ALTER TABLE "employment_types" DROP COLUMN "created_by_display";
  ALTER TABLE "employment_types" DROP COLUMN "modified_by_display";
  ALTER TABLE "employment_types" DROP COLUMN "reviewed_by_display";
  ALTER TABLE "employment_types" DROP COLUMN "published_by_display";
  ALTER TABLE "_employment_types_v" DROP COLUMN "version_created_by_display";
  ALTER TABLE "_employment_types_v" DROP COLUMN "version_modified_by_display";
  ALTER TABLE "_employment_types_v" DROP COLUMN "version_reviewed_by_display";
  ALTER TABLE "_employment_types_v" DROP COLUMN "version_published_by_display";
  ALTER TABLE "departments" DROP COLUMN "created_by_display";
  ALTER TABLE "departments" DROP COLUMN "modified_by_display";
  ALTER TABLE "departments" DROP COLUMN "reviewed_by_display";
  ALTER TABLE "departments" DROP COLUMN "published_by_display";
  ALTER TABLE "_departments_v" DROP COLUMN "version_created_by_display";
  ALTER TABLE "_departments_v" DROP COLUMN "version_modified_by_display";
  ALTER TABLE "_departments_v" DROP COLUMN "version_reviewed_by_display";
  ALTER TABLE "_departments_v" DROP COLUMN "version_published_by_display";
  ALTER TABLE "position_codes" DROP COLUMN "created_by_display";
  ALTER TABLE "position_codes" DROP COLUMN "modified_by_display";
  ALTER TABLE "position_codes" DROP COLUMN "reviewed_by_display";
  ALTER TABLE "position_codes" DROP COLUMN "published_by_display";
  ALTER TABLE "_position_codes_v" DROP COLUMN "version_created_by_display";
  ALTER TABLE "_position_codes_v" DROP COLUMN "version_modified_by_display";
  ALTER TABLE "_position_codes_v" DROP COLUMN "version_reviewed_by_display";
  ALTER TABLE "_position_codes_v" DROP COLUMN "version_published_by_display";
  ALTER TABLE "jobs" DROP COLUMN "created_by_display";
  ALTER TABLE "jobs" DROP COLUMN "modified_by_display";
  ALTER TABLE "jobs" DROP COLUMN "reviewed_by_display";
  ALTER TABLE "jobs" DROP COLUMN "published_by_display";
  ALTER TABLE "_jobs_v" DROP COLUMN "version_created_by_display";
  ALTER TABLE "_jobs_v" DROP COLUMN "version_modified_by_display";
  ALTER TABLE "_jobs_v" DROP COLUMN "version_reviewed_by_display";
  ALTER TABLE "_jobs_v" DROP COLUMN "version_published_by_display";
  ALTER TABLE "hiring_history" DROP COLUMN "actor_display";
  ALTER TABLE "hiring_history" DROP COLUMN "assignee_display";
  ALTER TABLE "faqs" DROP COLUMN "created_by_display";
  ALTER TABLE "faqs" DROP COLUMN "modified_by_display";
  ALTER TABLE "faqs" DROP COLUMN "reviewed_by_display";
  ALTER TABLE "faqs" DROP COLUMN "published_by_display";
  ALTER TABLE "_faqs_v" DROP COLUMN "version_created_by_display";
  ALTER TABLE "_faqs_v" DROP COLUMN "version_modified_by_display";
  ALTER TABLE "_faqs_v" DROP COLUMN "version_reviewed_by_display";
  ALTER TABLE "_faqs_v" DROP COLUMN "version_published_by_display";
  ALTER TABLE "announcements" DROP COLUMN "created_by_display";
  ALTER TABLE "announcements" DROP COLUMN "modified_by_display";
  ALTER TABLE "announcements" DROP COLUMN "reviewed_by_display";
  ALTER TABLE "announcements" DROP COLUMN "published_by_display";
  ALTER TABLE "_announcements_v" DROP COLUMN "version_created_by_display";
  ALTER TABLE "_announcements_v" DROP COLUMN "version_modified_by_display";
  ALTER TABLE "_announcements_v" DROP COLUMN "version_reviewed_by_display";
  ALTER TABLE "_announcements_v" DROP COLUMN "version_published_by_display";
  ALTER TABLE "legal_pages" DROP COLUMN "created_by_display";
  ALTER TABLE "legal_pages" DROP COLUMN "modified_by_display";
  ALTER TABLE "legal_pages" DROP COLUMN "reviewed_by_display";
  ALTER TABLE "legal_pages" DROP COLUMN "published_by_display";
  ALTER TABLE "_legal_pages_v" DROP COLUMN "version_created_by_display";
  ALTER TABLE "_legal_pages_v" DROP COLUMN "version_modified_by_display";
  ALTER TABLE "_legal_pages_v" DROP COLUMN "version_reviewed_by_display";
  ALTER TABLE "_legal_pages_v" DROP COLUMN "version_published_by_display";
  ALTER TABLE "company_settings" DROP COLUMN "created_by_display";
  ALTER TABLE "company_settings" DROP COLUMN "modified_by_display";
  ALTER TABLE "company_settings" DROP COLUMN "reviewed_by_display";
  ALTER TABLE "company_settings" DROP COLUMN "published_by_display";
  ALTER TABLE "_company_settings_v" DROP COLUMN "version_created_by_display";
  ALTER TABLE "_company_settings_v" DROP COLUMN "version_modified_by_display";
  ALTER TABLE "_company_settings_v" DROP COLUMN "version_reviewed_by_display";
  ALTER TABLE "_company_settings_v" DROP COLUMN "version_published_by_display";
  ALTER TABLE "page_seo" DROP COLUMN "created_by_display";
  ALTER TABLE "page_seo" DROP COLUMN "modified_by_display";
  ALTER TABLE "page_seo" DROP COLUMN "reviewed_by_display";
  ALTER TABLE "page_seo" DROP COLUMN "published_by_display";
  ALTER TABLE "_page_seo_v" DROP COLUMN "version_created_by_display";
  ALTER TABLE "_page_seo_v" DROP COLUMN "version_modified_by_display";
  ALTER TABLE "_page_seo_v" DROP COLUMN "version_reviewed_by_display";
  ALTER TABLE "_page_seo_v" DROP COLUMN "version_published_by_display";
  ALTER TABLE "recruitment_settings" DROP COLUMN "created_by_display";
  ALTER TABLE "recruitment_settings" DROP COLUMN "modified_by_display";
  ALTER TABLE "recruitment_settings" DROP COLUMN "reviewed_by_display";
  ALTER TABLE "recruitment_settings" DROP COLUMN "published_by_display";
  ALTER TABLE "_recruitment_settings_v" DROP COLUMN "version_created_by_display";
  ALTER TABLE "_recruitment_settings_v" DROP COLUMN "version_modified_by_display";
  ALTER TABLE "_recruitment_settings_v" DROP COLUMN "version_reviewed_by_display";
  ALTER TABLE "_recruitment_settings_v" DROP COLUMN "version_published_by_display";`)
}
