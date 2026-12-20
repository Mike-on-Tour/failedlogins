# Change Log
All changes to `Failed Logins` will be documented in this file.

The format is based on [Keep a Changelog](http://keepachangelog.com/)
and this project adheres to [Semantic Versioning](http://semver.org/).

## [2.3.1] - 2026-12-20

### Added
-	Added a line into the `event/listener.php` file's function `page_footer()` setting the number of failed logins within the user's data array to 0 in order to still close the
	message after clicking the "Close message" button if JS is deactivated
-	An additional condition in the `event/listener.php` file's `login_box_failed()` function to check for the error status of an deactivated user logging in to prevent this a
	failed login attempt

### Changed
-	The reportee in the user log from `ANONYMOUS` to the user_id provided within event data
-	Template variable missing a `MOT_FL_` prefix in `event/listener.php` and `styles/prosilver/template/event/overall_header_content_before.html`

### Fixed
-	Blocking user input forms if the message window is displayed due to the usage of `S_FORM_TOKEN` as its form key variable by defining a new variable `S_FORM_TOKEN_MOT_FL`
-	A language error in `language/en/mot_fl_common.php`

### Removed
  
  
## [2.3.0] - 2026-12-06

### Added
-	A function to the `ext.php` file to get the minimum and maximum versions and their respective conditions from the `require` and `extra` sections of the `composer.json` file in
	order to prevent errors due to the duplicate entries in those two files
-	Dynamic JSON Badges to the `README.md` file to get the currently valid version information from the GitHub repository's tagged `composer.json` file

### Changed
-	Minimum version of phpBB to 3.3.9
-	PHP compatibility to minimum version of PHP 8.1.34 and maximum version of 8.6.x
-	Improved code readability in `event/listener.php`
-	Improved and shortened the code in `ext.php` (many thanks to LukeWCS from phpBB.de for the work)

### Fixed

### Removed
-	The `phpbb/phpbb` key and its value from the `require` section of the `composer.json` file
  
  
## [2.2.0] - 2025-11-25

### Added

### Changed
-	Maximum PHP version to 8.5.x
-	All constructor declarations to [Constructor Property Promotion](https://www.php.net/releases/8.0/de.php#constructor-property-promotion) (a new PHP feature starting with PHP 8.0)

### Fixed
-	A problem with a PHP warning of an undefined array key `user_row` if the login failed with an invalid form message

### Removed
  
  
## [2.1.0] - 2025-06-30

### Added
-	An `if` clause to the `login_box_failed()` function of the event listener to prevent counting failed attempts for the guest user (anonymous) if an unknown username was used
-	An `ext.php` file including a new language file to display error messages during install if PHP or phpBB versions are unable to cope with the extension

### Changed
-	All function definitions into using typed parameters

### Fixed
-	A problem with the user language setup which led to a fallback to the `en` language for system language variables

### Removed
  
  
## [2.0.0] - 2025-03-03

### Added

### Changed
-	Completely revised version of tas2580's abandoned extension

### Fixed

### Removed
  
  
## [1.1.0] - 2016

Last developed version for phpBB 3.1.x by tas2580, since then abandoned
