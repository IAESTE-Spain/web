-- The API and the CMS each own a database. Neither reads the other's.
CREATE DATABASE iaeste_app;
CREATE DATABASE iaeste_cms;
-- Throwaway database for the API's repository tests (TEST_DATABASE_URL).
CREATE DATABASE iaeste_app_test;
-- Throwaway database for the CMS's access tests (CMS_TEST_DATABASE_URL).
CREATE DATABASE iaeste_cms_test;
