/// 用户目标设置模型
class UserGoal {
  final int weeklyDays; // 每周运动天数
  final int sessionMinutes; // 每次训练时长
  final int weeklyCalories; // 每周消耗卡路里

  const UserGoal({
    this.weeklyDays = 3,
    this.sessionMinutes = 30,
    this.weeklyCalories = 1500,
  });

  Map<String, dynamic> toMap() {
    return {
      'weekly_days': weeklyDays,
      'session_minutes': sessionMinutes,
      'weekly_calories': weeklyCalories,
    };
  }

  factory UserGoal.fromMap(Map<String, dynamic> map) {
    return UserGoal(
      weeklyDays: map['weekly_days'] as int? ?? 3,
      sessionMinutes: map['session_minutes'] as int? ?? 30,
      weeklyCalories: map['weekly_calories'] as int? ?? 1500,
    );
  }

  UserGoal copyWith({
    int? weeklyDays,
    int? sessionMinutes,
    int? weeklyCalories,
  }) {
    return UserGoal(
      weeklyDays: weeklyDays ?? this.weeklyDays,
      sessionMinutes: sessionMinutes ?? this.sessionMinutes,
      weeklyCalories: weeklyCalories ?? this.weeklyCalories,
    );
  }
}
