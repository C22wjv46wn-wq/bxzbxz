import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../providers/settings_provider.dart';
import '../models/user_goal.dart';
import '../utils/theme.dart';

class SettingsPage extends StatelessWidget {
  const SettingsPage({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('设置'),
      ),
      body: Consumer<SettingsProvider>(
        builder: (context, settings, child) {
          return ListView(
            padding: const EdgeInsets.all(16),
            children: [
              // 目标设置
              _SectionTitle(title: '目标设置'),
              Card(
                child: Column(
                  children: [
                    _GoalSettingTile(
                      icon: Icons.calendar_today,
                      title: '每周运动天数',
                      value: '${settings.userGoal.weeklyDays}天',
                      onTap: () => _showWeeklyDaysPicker(context, settings),
                    ),
                    const Divider(height: 1),
                    _GoalSettingTile(
                      icon: Icons.timer,
                      title: '每次训练时长',
                      value: '${settings.userGoal.sessionMinutes}分钟',
                      onTap: () => _showSessionMinutesPicker(context, settings),
                    ),
                    const Divider(height: 1),
                    _GoalSettingTile(
                      icon: Icons.local_fire_department,
                      title: '每周消耗卡路里',
                      value: '${settings.userGoal.weeklyCalories}kcal',
                      onTap: () => _showWeeklyCaloriesPicker(context, settings),
                    ),
                  ],
                ),
              ),
              const SizedBox(height: 24),

              // 提醒设置
              _SectionTitle(title: '提醒设置'),
              Card(
                child: Column(
                  children: [
                    SwitchListTile(
                      secondary: const Icon(Icons.notifications_active),
                      title: const Text('训练提醒'),
                      subtitle: const Text('每日固定时间提醒打卡'),
                      value: settings.reminderEnabled,
                      onChanged: (value) => settings.setReminderEnabled(value),
                      activeColor: AppTheme.primaryColor,
                    ),
                    if (settings.reminderEnabled) ...[
                      const Divider(height: 1),
                      _GoalSettingTile(
                        icon: Icons.access_time,
                        title: '提醒时间',
                        value: settings.reminderTime,
                        onTap: () => _showTimePicker(context, settings),
                      ),
                    ],
                  ],
                ),
              ),
              const SizedBox(height: 24),

              // 关于
              _SectionTitle(title: '关于'),
              Card(
                child: Column(
                  children: [
                    ListTile(
                      leading: const Icon(Icons.info_outline),
                      title: const Text('版本'),
                      trailing: const Text(
                        '1.0.0',
                        style: TextStyle(color: AppTheme.textSecondary),
                      ),
                    ),
                    const Divider(height: 1),
                    ListTile(
                      leading: const Icon(Icons.description_outlined),
                      title: const Text('功能说明'),
                      trailing: const Icon(Icons.chevron_right),
                      onTap: () => _showFeaturesDialog(context),
                    ),
                  ],
                ),
              ),
            ],
          );
        },
      ),
    );
  }

  void _showWeeklyDaysPicker(BuildContext context, SettingsProvider settings) {
    showDialog(
      context: context,
      builder: (context) => _NumberPickerDialog(
        title: '每周运动天数',
        value: settings.userGoal.weeklyDays,
        min: 1,
        max: 7,
        unit: '天',
        onChanged: (value) {
          settings.updateUserGoal(
            settings.userGoal.copyWith(weeklyDays: value),
          );
        },
      ),
    );
  }

  void _showSessionMinutesPicker(
      BuildContext context, SettingsProvider settings) {
    showDialog(
      context: context,
      builder: (context) => _NumberPickerDialog(
        title: '每次训练时长',
        value: settings.userGoal.sessionMinutes,
        min: 10,
        max: 120,
        step: 10,
        unit: '分钟',
        onChanged: (value) {
          settings.updateUserGoal(
            settings.userGoal.copyWith(sessionMinutes: value),
          );
        },
      ),
    );
  }

  void _showWeeklyCaloriesPicker(
      BuildContext context, SettingsProvider settings) {
    showDialog(
      context: context,
      builder: (context) => _NumberPickerDialog(
        title: '每周消耗卡路里',
        value: settings.userGoal.weeklyCalories,
        min: 500,
        max: 5000,
        step: 100,
        unit: 'kcal',
        onChanged: (value) {
          settings.updateUserGoal(
            settings.userGoal.copyWith(weeklyCalories: value),
          );
        },
      ),
    );
  }

  void _showTimePicker(BuildContext context, SettingsProvider settings) async {
    final parts = settings.reminderTime.split(':');
    final hour = int.parse(parts[0]);
    final minute = int.parse(parts[1]);

    final time = await showTimePicker(
      context: context,
      initialTime: TimeOfDay(hour: hour, minute: minute),
    );

    if (time != null) {
      final timeStr =
          '${time.hour.toString().padLeft(2, '0')}:${time.minute.toString().padLeft(2, '0')}';
      settings.setReminderTime(timeStr);
    }
  }

  void _showFeaturesDialog(BuildContext context) {
    showDialog(
      context: context,
      builder: (context) => AlertDialog(
        title: const Text('功能说明'),
        content: const SingleChildScrollView(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            mainAxisSize: MainAxisSize.min,
            children: [
              Text(
                '健身打卡APP',
                style: TextStyle(fontWeight: FontWeight.bold),
              ),
              SizedBox(height: 8),
              Text('一款轻量化的健身打卡应用，主打居家、办公室双场景使用。'),
              SizedBox(height: 16),
              Text('核心功能：', style: TextStyle(fontWeight: FontWeight.bold)),
              SizedBox(height: 8),
              Text('• 每日打卡 - 记录力量训练和运动消耗'),
              Text('• 动作库 - 居家/办公室健身动作详解'),
              Text('• 历史记录 - 日历视图和数据统计'),
              Text('• 目标设置 - 自定义每周运动目标'),
              Text('• 训练提醒 - 每日定时提醒'),
              SizedBox(height: 16),
              Text(
                '特点：纯本地运行，无社交、无视频功能，面向健身新手。',
                style: TextStyle(color: AppTheme.textSecondary),
              ),
            ],
          ),
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(context),
            child: const Text('知道了'),
          ),
        ],
      ),
    );
  }
}

class _SectionTitle extends StatelessWidget {
  final String title;

  const _SectionTitle({required this.title});

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.only(left: 4, bottom: 8),
      child: Text(
        title,
        style: const TextStyle(
          fontSize: 14,
          fontWeight: FontWeight.bold,
          color: AppTheme.textSecondary,
        ),
      ),
    );
  }
}

class _GoalSettingTile extends StatelessWidget {
  final IconData icon;
  final String title;
  final String value;
  final VoidCallback onTap;

  const _GoalSettingTile({
    required this.icon,
    required this.title,
    required this.value,
    required this.onTap,
  });

  @override
  Widget build(BuildContext context) {
    return ListTile(
      leading: Icon(icon, color: AppTheme.primaryColor),
      title: Text(title),
      trailing: Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          Text(
            value,
            style: const TextStyle(
              color: AppTheme.primaryColor,
              fontWeight: FontWeight.w600,
            ),
          ),
          const SizedBox(width: 4),
          const Icon(Icons.chevron_right, color: AppTheme.textSecondary),
        ],
      ),
      onTap: onTap,
    );
  }
}

class _NumberPickerDialog extends StatefulWidget {
  final String title;
  final int value;
  final int min;
  final int max;
  final int step;
  final String unit;
  final Function(int) onChanged;

  const _NumberPickerDialog({
    required this.title,
    required this.value,
    required this.min,
    required this.max,
    this.step = 1,
    required this.unit,
    required this.onChanged,
  });

  @override
  State<_NumberPickerDialog> createState() => _NumberPickerDialogState();
}

class _NumberPickerDialogState extends State<_NumberPickerDialog> {
  late int _currentValue;

  @override
  void initState() {
    super.initState();
    _currentValue = widget.value;
  }

  @override
  Widget build(BuildContext context) {
    return AlertDialog(
      title: Text(widget.title),
      content: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          Row(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              IconButton(
                icon: const Icon(Icons.remove_circle_outline),
                onPressed: _currentValue > widget.min
                    ? () => setState(() =>
                        _currentValue = (_currentValue - widget.step)
                            .clamp(widget.min, widget.max))
                    : null,
              ),
              const SizedBox(width: 16),
              Text(
                '$_currentValue',
                style: const TextStyle(
                  fontSize: 32,
                  fontWeight: FontWeight.bold,
                  color: AppTheme.primaryColor,
                ),
              ),
              const SizedBox(width: 8),
              Text(
                widget.unit,
                style: const TextStyle(
                  fontSize: 16,
                  color: AppTheme.textSecondary,
                ),
              ),
              const SizedBox(width: 16),
              IconButton(
                icon: const Icon(Icons.add_circle_outline),
                onPressed: _currentValue < widget.max
                    ? () => setState(() =>
                        _currentValue = (_currentValue + widget.step)
                            .clamp(widget.min, widget.max))
                    : null,
              ),
            ],
          ),
          const SizedBox(height: 16),
          Slider(
            value: _currentValue.toDouble(),
            min: widget.min.toDouble(),
            max: widget.max.toDouble(),
            divisions: (widget.max - widget.min) ~/ widget.step,
            onChanged: (value) {
              setState(() => _currentValue = value.toInt());
            },
          ),
        ],
      ),
      actions: [
        TextButton(
          onPressed: () => Navigator.pop(context),
          child: const Text('取消'),
        ),
        ElevatedButton(
          onPressed: () {
            widget.onChanged(_currentValue);
            Navigator.pop(context);
          },
          child: const Text('确定'),
        ),
      ],
    );
  }
}
