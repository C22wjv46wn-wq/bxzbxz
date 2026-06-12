/// 力量训练记录模型
class StrengthRecord {
  final int? id;
  final DateTime date;
  final String bodyPart; // 训练部位: 胸/背/肩/臂/腿/核心
  final String actionName; // 动作名称
  final int sets; // 组数
  final int reps; // 次数
  final double weight; // 负重(kg), 0表示徒手
  final String? note; // 备注

  StrengthRecord({
    this.id,
    required this.date,
    required this.bodyPart,
    required this.actionName,
    required this.sets,
    required this.reps,
    this.weight = 0,
    this.note,
  });

  Map<String, dynamic> toMap() {
    return {
      'id': id,
      'date': date.toIso8601String(),
      'body_part': bodyPart,
      'action_name': actionName,
      'sets': sets,
      'reps': reps,
      'weight': weight,
      'note': note,
    };
  }

  factory StrengthRecord.fromMap(Map<String, dynamic> map) {
    return StrengthRecord(
      id: map['id'] as int?,
      date: DateTime.parse(map['date'] as String),
      bodyPart: map['body_part'] as String,
      actionName: map['action_name'] as String,
      sets: map['sets'] as int,
      reps: map['reps'] as int,
      weight: (map['weight'] as num).toDouble(),
      note: map['note'] as String?,
    );
  }

  StrengthRecord copyWith({
    int? id,
    DateTime? date,
    String? bodyPart,
    String? actionName,
    int? sets,
    int? reps,
    double? weight,
    String? note,
  }) {
    return StrengthRecord(
      id: id ?? this.id,
      date: date ?? this.date,
      bodyPart: bodyPart ?? this.bodyPart,
      actionName: actionName ?? this.actionName,
      sets: sets ?? this.sets,
      reps: reps ?? this.reps,
      weight: weight ?? this.weight,
      note: note ?? this.note,
    );
  }
}
