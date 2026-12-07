/**
*
* @package MoT Failed Logins v2.0.0
* @copyright (c) 2025 Mike-on-Tour
* @license http://opensource.org/licenses/gpl-2.0.php GNU General Public License v2
*
*/

phpbb.addAjaxCallback('failedlogins.remove', function(data) {
	if (!data.S_USER_WARNING && data.S_USER_NOTICE) {
		$('#failedlogins').remove();
	}
});
