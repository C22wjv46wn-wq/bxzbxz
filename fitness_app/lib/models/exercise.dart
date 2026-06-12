/// 健身动作模型
class Exercise {
  final String id;
  final String name; // 动作名称
  final String category; // 类别: 力量/燃脂/拉伸/坐姿/站立/肩颈/下肢
  final String scene; // 场景: 居家/办公室
  final String difficulty; // 难度: 低/中/高
  final int duration; // 练习时长(组/次数/秒)
  final String instruction; // 动作要领
  final String description; // 描述

  const Exercise({
    required this.id,
    required this.name,
    required this.category,
    required this.scene,
    required this.difficulty,
    required this.duration,
    required this.instruction,
    required this.description,
  });
}
