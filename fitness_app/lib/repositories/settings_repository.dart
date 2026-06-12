import 'package:shared_preferences/shared_preferences.dart';
import '../models/user_goal.dart';

class SettingsRepository {
  static const String _keyWeeklyDays = 'weekly_days';
  static const String _keySessionMinutes = 'session_minutes';
  static const String _keyWeeklyCalories = 'weekly_calories';
  static const String _keyReminderEnabled = 'reminder_enabled';
  static const String _keyReminderTime = 'reminder_time';

  Future<UserGoal> getUserGoal() async {
    final prefs = await SharedPreferences.getInstance();
    return UserGoal(
      weeklyDays: prefs.getInt(_keyWeeklyDays) ?? 3,
      sessionMinutes: prefs.getInt(_keySessionMinutes) ?? 30,
      weeklyCalories: prefs.getInt(_keyWeeklyCalories) ?? 1500,
    );
  }

  Future<void> saveUserGoal(UserGoal goal) async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.setInt(_keyWeeklyDays, goal.weeklyDays);
    await prefs.setInt(_keySessionMinutes, goal.sessionMinutes);
    await prefs.setInt(_keyWeeklyCalories, goal.weeklyCalories);
  }

  Future<bool> getReminderEnabled() async {
    final prefs = await SharedPreferences.getInstance();
    return prefs.getBool(_keyReminderEnabled) ?? false;
  }

  Future<void> setReminderEnabled(bool enabled) async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.setBool(_keyReminderEnabled, enabled);
  }

  Future<String> getReminderTime() async {
    final prefs = await SharedPreferences.getInstance();
    return prefs.getString(_keyReminderTime) ?? '19:00';
  }

  Future<void> setReminderTime(String time) async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.setString(_keyReminderTime, time);
  }
}
