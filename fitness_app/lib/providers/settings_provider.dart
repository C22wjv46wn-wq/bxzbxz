import 'package:flutter/foundation.dart';
import '../models/user_goal.dart';
import '../repositories/settings_repository.dart';

class SettingsProvider extends ChangeNotifier {
  final SettingsRepository _repo = SettingsRepository();

  UserGoal _userGoal = const UserGoal();
  bool _reminderEnabled = false;
  String _reminderTime = '19:00';
  bool _isLoading = false;

  UserGoal get userGoal => _userGoal;
  bool get reminderEnabled => _reminderEnabled;
  String get reminderTime => _reminderTime;
  bool get isLoading => _isLoading;

  Future<void> loadSettings() async {
    _isLoading = true;
    notifyListeners();

    _userGoal = await _repo.getUserGoal();
    _reminderEnabled = await _repo.getReminderEnabled();
    _reminderTime = await _repo.getReminderTime();

    _isLoading = false;
    notifyListeners();
  }

  Future<void> updateUserGoal(UserGoal goal) async {
    _userGoal = goal;
    await _repo.saveUserGoal(goal);
    notifyListeners();
  }

  Future<void> setReminderEnabled(bool enabled) async {
    _reminderEnabled = enabled;
    await _repo.setReminderEnabled(enabled);
    notifyListeners();
  }

  Future<void> setReminderTime(String time) async {
    _reminderTime = time;
    await _repo.setReminderTime(time);
    notifyListeners();
  }
}
