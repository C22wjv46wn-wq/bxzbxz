import 'package:sqflite/sqflite.dart';
import 'package:path/path.dart';
import '../models/strength_record.dart';
import '../models/cardio_record.dart';

class DatabaseRepository {
  static Database? _database;

  Future<Database> get database async {
    if (_database != null) return _database!;
    _database = await _initDatabase();
    return _database!;
  }

  Future<Database> _initDatabase() async {
    String path = join(await getDatabasesPath(), 'fitness.db');
    return await openDatabase(
      path,
      version: 1,
      onCreate: _onCreate,
    );
  }

  Future<void> _onCreate(Database db, int version) async {
    await db.execute('''
      CREATE TABLE strength_records (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        date TEXT NOT NULL,
        body_part TEXT NOT NULL,
        action_name TEXT NOT NULL,
        sets INTEGER NOT NULL,
        reps INTEGER NOT NULL,
        weight REAL NOT NULL,
        note TEXT
      )
    ''');

    await db.execute('''
      CREATE TABLE cardio_records (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        date TEXT NOT NULL,
        cardio_type TEXT NOT NULL,
        duration INTEGER NOT NULL,
        calories INTEGER NOT NULL,
        note TEXT
      )
    ''');
  }

  // 力量训练记录操作
  Future<int> insertStrengthRecord(StrengthRecord record) async {
    final db = await database;
    return await db.insert('strength_records', record.toMap());
  }

  Future<List<StrengthRecord>> getStrengthRecordsByDate(DateTime date) async {
    final db = await database;
    final dateStr = DateTime(date.year, date.month, date.day).toIso8601String();
    final nextDateStr = DateTime(date.year, date.month, date.day + 1).toIso8601String();
    final List<Map<String, dynamic>> maps = await db.query(
      'strength_records',
      where: 'date >= ? AND date < ?',
      whereArgs: [dateStr, nextDateStr],
      orderBy: 'id DESC',
    );
    return List.generate(maps.length, (i) => StrengthRecord.fromMap(maps[i]));
  }

  Future<List<StrengthRecord>> getStrengthRecordsByDateRange(
      DateTime start, DateTime end) async {
    final db = await database;
    final List<Map<String, dynamic>> maps = await db.query(
      'strength_records',
      where: 'date >= ? AND date <= ?',
      whereArgs: [start.toIso8601String(), end.toIso8601String()],
      orderBy: 'date DESC',
    );
    return List.generate(maps.length, (i) => StrengthRecord.fromMap(maps[i]));
  }

  Future<int> updateStrengthRecord(StrengthRecord record) async {
    final db = await database;
    return await db.update(
      'strength_records',
      record.toMap(),
      where: 'id = ?',
      whereArgs: [record.id],
    );
  }

  Future<int> deleteStrengthRecord(int id) async {
    final db = await database;
    return await db.delete(
      'strength_records',
      where: 'id = ?',
      whereArgs: [id],
    );
  }

  // 运动消耗记录操作
  Future<int> insertCardioRecord(CardioRecord record) async {
    final db = await database;
    return await db.insert('cardio_records', record.toMap());
  }

  Future<List<CardioRecord>> getCardioRecordsByDate(DateTime date) async {
    final db = await database;
    final dateStr = DateTime(date.year, date.month, date.day).toIso8601String();
    final nextDateStr = DateTime(date.year, date.month, date.day + 1).toIso8601String();
    final List<Map<String, dynamic>> maps = await db.query(
      'cardio_records',
      where: 'date >= ? AND date < ?',
      whereArgs: [dateStr, nextDateStr],
      orderBy: 'id DESC',
    );
    return List.generate(maps.length, (i) => CardioRecord.fromMap(maps[i]));
  }

  Future<List<CardioRecord>> getCardioRecordsByDateRange(
      DateTime start, DateTime end) async {
    final db = await database;
    final List<Map<String, dynamic>> maps = await db.query(
      'cardio_records',
      where: 'date >= ? AND date <= ?',
      whereArgs: [start.toIso8601String(), end.toIso8601String()],
      orderBy: 'date DESC',
    );
    return List.generate(maps.length, (i) => CardioRecord.fromMap(maps[i]));
  }

  Future<int> updateCardioRecord(CardioRecord record) async {
    final db = await database;
    return await db.update(
      'cardio_records',
      record.toMap(),
      where: 'id = ?',
      whereArgs: [record.id],
    );
  }

  Future<int> deleteCardioRecord(int id) async {
    final db = await database;
    return await db.delete(
      'cardio_records',
      where: 'id = ?',
      whereArgs: [id],
    );
  }

  // 获取累计统计数据
  Future<Map<String, int>> getStatistics(DateTime start, DateTime end) async {
    final db = await database;

    final strengthResult = await db.rawQuery('''
      SELECT COUNT(DISTINCT date(date)) as days,
             SUM(sets * reps) as total_reps,
             SUM(sets * reps * weight) as total_volume
      FROM strength_records
      WHERE date >= ? AND date <= ?
    ''', [start.toIso8601String(), end.toIso8601String()]);

    final cardioResult = await db.rawQuery('''
      SELECT SUM(duration) as total_duration,
             SUM(calories) as total_calories
      FROM cardio_records
      WHERE date >= ? AND date <= ?
    ''', [start.toIso8601String(), end.toIso8601String()]);

    return {
      'exercise_days': (strengthResult.first['days'] as num?)?.toInt() ?? 0,
      'total_reps': (strengthResult.first['total_reps'] as num?)?.toInt() ?? 0,
      'total_volume': (strengthResult.first['total_volume'] as num?)?.toInt() ?? 0,
      'total_duration': (cardioResult.first['total_duration'] as num?)?.toInt() ?? 0,
      'total_calories': (cardioResult.first['total_calories'] as num?)?.toInt() ?? 0,
    };
  }
}
