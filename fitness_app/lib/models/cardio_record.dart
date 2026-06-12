/// 运动消耗记录模型
class CardioRecord {
  final int? id;
  final DateTime date;
  final String cardioType; // 运动类型: 有氧/HIIT/拉伸/其他
  final int duration; // 时长(分钟)
  final int calories; // 卡路里消耗
  final String? note;

  CardioRecord({
    this.id,
    required this.date,
    required this.cardioType,
    required this.duration,
    required this.calories,
    this.note,
  });

  Map<String, dynamic> toMap() {
    return {
      'id': id,
      'date': date.toIso8601String(),
      'cardio_type': cardioType,
      'duration': duration,
      'calories': calories,
      'note': note,
    };
  }

  factory CardioRecord.fromMap(Map<String, dynamic> map) {
    return CardioRecord(
      id: map['id'] as int?,
      date: DateTime.parse(map['date'] as String),
      cardioType: map['cardio_type'] as String,
      duration: map['duration'] as int,
      calories: map['calories'] as int,
      note: map['note'] as String?,
    );
  }

  CardioRecord copyWith({
    int? id,
    DateTime? date,
    String? cardioType,
    int? duration,
    int? calories,
    String? note,
  }) {
    return CardioRecord(
      id: id ?? this.id,
      date: date ?? this.date,
      cardioType: cardioType ?? this.cardioType,
      duration: duration ?? this.duration,
      calories: calories ?? this.calories,
      note: note ?? this.note,
    );
  }
}
