import 'package:flutter/foundation.dart';
import '../models/strength_record.dart';
import '../models/cardio_record.dart';
import '../repositories/database_repository.dart';

class FitnessProvider extends ChangeNotifier {
  final DatabaseRepository _db = DatabaseRepository();

  List<StrengthRecord> _strengthRecords = [];
  List<CardioRecord> _cardioRecords = [];
  DateTime _selectedDate = DateTime.now();
  bool _isLoading = false;

  List<StrengthRecord> get strengthRecords => _strengthRecords;
  List<CardioRecord> get cardioRecords => _cardioRecords;
  DateTime get selectedDate => _selectedDate;
  bool get isLoading => _isLoading;

  // 获取当日打卡状态
  bool get hasCheckIn =>
      _strengthRecords.isNotEmpty || _cardioRecords.isNotEmpty;

  // 获取当日总卡路里
  int get todayCalories {
    return _cardioRecords.fold(0, (sum, record) => sum + record.calories);
  }

  // 获取当日总训练时长
  int get todayDuration {
    return _cardioRecords.fold(0, (sum, record) => sum + record.duration);
  }

  // 获取当日总组数
  int get todaySets {
    return _strengthRecords.fold(0, (sum, record) => sum + record.sets);
  }

  void setSelectedDate(DateTime date) {
    _selectedDate = date;
    loadRecordsForDate(date);
  }

  Future<void> loadRecordsForDate(DateTime date) async {
    _isLoading = true;
    notifyListeners();

    _selectedDate = DateTime(date.year, date.month, date.day);
    _strengthRecords = await _db.getStrengthRecordsByDate(_selectedDate);
    _cardioRecords = await _db.getCardioRecordsByDate(_selectedDate);

    _isLoading = false;
    notifyListeners();
  }

  Future<void> addStrengthRecord(StrengthRecord record) async {
    await _db.insertStrengthRecord(record);
    await loadRecordsForDate(_selectedDate);
  }

  Future<void> updateStrengthRecord(StrengthRecord record) async {
    await _db.updateStrengthRecord(record);
    await loadRecordsForDate(_selectedDate);
  }

  Future<void> deleteStrengthRecord(int id) async {
    await _db.deleteStrengthRecord(id);
    await loadRecordsForDate(_selectedDate);
  }

  Future<void> addCardioRecord(CardioRecord record) async {
    await _db.insertCardioRecord(record);
    await loadRecordsForDate(_selectedDate);
  }

  Future<void> updateCardioRecord(CardioRecord record) async {
    await _db.updateCardioRecord(record);
    await loadRecordsForDate(_selectedDate);
  }

  Future<void> deleteCardioRecord(int id) async {
    await _db.deleteCardioRecord(id);
    await loadRecordsForDate(_selectedDate);
  }

  // 获取日期范围内的统计数据
  Future<Map<String, int>> getStatistics(DateTime start, DateTime end) async {
    return await _db.getStatistics(start, end);
  }

  // 获取历史记录（用于日历显示）
  Future<Set<DateTime>> getCheckInDates(int year, int month) async {
    final start = DateTime(year, month, 1);
    final end = DateTime(year, month + 1, 0, 23, 59, 59);

    final strengthRecords =
        await _db.getStrengthRecordsByDateRange(start, end);
    final cardioRecords = await _db.getCardioRecordsByDateRange(start, end);

    final dates = <DateTime>{};
    for (var record in strengthRecords) {
      final d = DateTime(
          record.date.year, record.date.month, record.date.day);
      dates.add(d);
    }
    for (var record in cardioRecords) {
      final d =
          DateTime(record.date.year, record.date.month, record.date.day);
      dates.add(d);
    }
    return dates;
  }
}
