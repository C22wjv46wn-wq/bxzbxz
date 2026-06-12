import 'package:intl/intl.dart';

class DateUtils {
  static final DateFormat _dateFormat = DateFormat('yyyy-MM-dd');
  static final DateFormat _dateDisplayFormat = DateFormat('MM月dd日');
  static final DateFormat _weekdayFormat = DateFormat('EEEE');
  static final DateFormat _monthYearFormat = DateFormat('yyyy年MM月');

  static String formatDate(DateTime date) {
    return _dateFormat.format(date);
  }

  static String formatDateDisplay(DateTime date) {
    return _dateDisplayFormat.format(date);
  }

  static String formatWeekday(DateTime date) {
    return _weekdayFormat.format(date);
  }

  static String formatMonthYear(DateTime date) {
    return _monthYearFormat.format(date);
  }

  static bool isSameDay(DateTime a, DateTime b) {
    return a.year == b.year && a.month == b.month && a.day == b.day;
  }

  static String getRelativeDate(DateTime date) {
    final now = DateTime.now();
    final today = DateTime(now.year, now.month, now.day);
    final targetDate = DateTime(date.year, date.month, date.day);

    final difference = targetDate.difference(today).inDays;

    if (difference == 0) return '今天';
    if (difference == 1) return '明天';
    if (difference == -1) return '昨天';
    if (difference > 1 && difference <= 7) return '$_difference天后';
    if (difference < -1 && difference >= -7) return '${-difference}天前';
    return formatDateDisplay(date);
  }
}
