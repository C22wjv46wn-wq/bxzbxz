import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../providers/fitness_provider.dart';
import '../providers/settings_provider.dart';
import '../utils/theme.dart';
import '../utils/date_utils.dart' as utils;
import '../widgets/stat_card.dart';

class HomePage extends StatefulWidget {
  final Function(int) onNavigate;

  const HomePage({super.key, required this.onNavigate});

  @override
  State<HomePage> createState() => _HomePageState();
}

class _HomePageState extends State<HomePage> {
  @override
  void initState() {
    super.initState();
    WidgetsBinding.instance.addPostFrameCallback((_) {
      context.read<FitnessProvider>().loadRecordsForDate(DateTime.now());
    });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('健身打卡'),
        actions: [
          IconButton(
            icon: const Icon(Icons.calendar_today),
            onPressed: () => widget.onNavigate(3),
          ),
        ],
      ),
      body: Consumer<FitnessProvider>(
        builder: (context, provider, child) {
          final today = DateTime.now();
          final hasCheckIn = provider.hasCheckIn;

          return RefreshIndicator(
            onRefresh: () => provider.loadRecordsForDate(today),
            child: SingleChildScrollView(
              physics: const AlwaysScrollableScrollPhysics(),
              padding: const EdgeInsets.all(16),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  // 日期显示
                  _buildDateSection(today, hasCheckIn),
                  const SizedBox(height: 24),

                  // 今日统计
                  const Text(
                    '今日统计',
                    style: TextStyle(
                      fontSize: 18,
                      fontWeight: FontWeight.bold,
                    ),
                  ),
                  const SizedBox(height: 12),
                  _buildStatisticsGrid(provider),
                  const SizedBox(height: 24),

                  // 快捷操作
                  const Text(
                    '快捷操作',
                    style: TextStyle(
                      fontSize: 18,
                      fontWeight: FontWeight.bold,
                    ),
                  ),
                  const SizedBox(height: 12),
                  _buildQuickActions(),
                  const SizedBox(height: 24),

                  // 本周目标进度
                  _buildWeeklyProgress(),
                ],
              ),
            ),
          );
        },
      ),
    );
  }

  Widget _buildDateSection(DateTime today, bool hasCheckIn) {
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(20),
        child: Row(
          children: [
            Container(
              width: 64,
              height: 64,
              decoration: BoxDecoration(
                color: hasCheckIn
                    ? AppTheme.successColor
                    : AppTheme.primaryColor.withOpacity(0.1),
                borderRadius: BorderRadius.circular(16),
              ),
              child: Icon(
                hasCheckIn ? Icons.check : Icons.fitness_center,
                color: hasCheckIn ? Colors.white : AppTheme.primaryColor,
                size: 32,
              ),
            ),
            const SizedBox(width: 16),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    utils.DateUtils.getRelativeDate(today),
                    style: const TextStyle(
                      fontSize: 24,
                      fontWeight: FontWeight.bold,
                    ),
                  ),
                  const SizedBox(height: 4),
                  Text(
                    '${today.month}月${today.day}日 ${utils.DateUtils.formatWeekday(today)}',
                    style: const TextStyle(
                      color: AppTheme.textSecondary,
                    ),
                  ),
                  const SizedBox(height: 4),
                  Text(
                    hasCheckIn ? '已打卡' : '还未打卡，开始训练吧！',
                    style: TextStyle(
                      color: hasCheckIn
                          ? AppTheme.successColor
                          : AppTheme.textSecondary,
                      fontWeight:
                          hasCheckIn ? FontWeight.w600 : FontWeight.normal,
                    ),
                  ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildStatisticsGrid(FitnessProvider provider) {
    return GridView.count(
      crossAxisCount: 2,
      shrinkWrap: true,
      physics: const NeverScrollableScrollPhysics(),
      mainAxisSpacing: 12,
      crossAxisSpacing: 12,
      childAspectRatio: 1.5,
      children: [
        StatCard(
          title: '训练组数',
          value: '${provider.todaySets}',
          unit: '组',
          icon: Icons.repeat,
        ),
        StatCard(
          title: '消耗卡路里',
          value: '${provider.todayCalories}',
          unit: 'kcal',
          icon: Icons.local_fire_department,
          color: Colors.orange,
        ),
        StatCard(
          title: '训练时长',
          value: '${provider.todayDuration}',
          unit: '分钟',
          icon: Icons.timer,
          color: AppTheme.secondaryColor,
        ),
        StatCard(
          title: '力量训练',
          value: '${provider.strengthRecords.length}',
          unit: '条',
          icon: Icons.fitness_center,
        ),
      ],
    );
  }

  Widget _buildQuickActions() {
    return Row(
      children: [
        Expanded(
          child: _QuickActionButton(
            icon: Icons.add_circle_outline,
            label: '力量训练',
            color: AppTheme.primaryColor,
            onTap: () => widget.onNavigate(1),
          ),
        ),
        const SizedBox(width: 12),
        Expanded(
          child: _QuickActionButton(
            icon: Icons.directions_run,
            label: '有氧/拉伸',
            color: Colors.orange,
            onTap: () => widget.onNavigate(1),
          ),
        ),
        const SizedBox(width: 12),
        Expanded(
          child: _QuickActionButton(
            icon: Icons.video_library_outlined,
            label: '动作库',
            color: AppTheme.secondaryColor,
            onTap: () => widget.onNavigate(2),
          ),
        ),
      ],
    );
  }

  Widget _buildWeeklyProgress() {
    return Consumer<SettingsProvider>(
      builder: (context, settings, child) {
        final goal = settings.userGoal;
        return Card(
          child: Padding(
            padding: const EdgeInsets.all(16),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                const Row(
                  children: [
                    Icon(Icons.flag, color: AppTheme.primaryColor, size: 20),
                    SizedBox(width: 8),
                    Text(
                      '本周目标',
                      style: TextStyle(
                        fontSize: 16,
                        fontWeight: FontWeight.bold,
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 16),
                _ProgressItem(
                  label: '每周运动天数',
                  current: 0,
                  target: goal.weeklyDays,
                  unit: '天',
                ),
                const SizedBox(height: 12),
                _ProgressItem(
                  label: '每次训练时长',
                  current: 0,
                  target: goal.sessionMinutes,
                  unit: '分钟',
                ),
                const SizedBox(height: 12),
                _ProgressItem(
                  label: '每周消耗卡路里',
                  current: 0,
                  target: goal.weeklyCalories,
                  unit: 'kcal',
                ),
              ],
            ),
          ),
        );
      },
    );
  }
}

class _QuickActionButton extends StatelessWidget {
  final IconData icon;
  final String label;
  final Color color;
  final VoidCallback onTap;

  const _QuickActionButton({
    required this.icon,
    required this.label,
    required this.color,
    required this.onTap,
  });

  @override
  Widget build(BuildContext context) {
    return Card(
      child: InkWell(
        onTap: onTap,
        borderRadius: BorderRadius.circular(12),
        child: Padding(
          padding: const EdgeInsets.symmetric(vertical: 16),
          child: Column(
            children: [
              Icon(icon, color: color, size: 28),
              const SizedBox(height: 8),
              Text(
                label,
                style: const TextStyle(fontSize: 12),
                textAlign: TextAlign.center,
              ),
            ],
          ),
        ),
      ),
    );
  }
}

class _ProgressItem extends StatelessWidget {
  final String label;
  final int current;
  final int target;
  final String unit;

  const _ProgressItem({
    required this.label,
    required this.current,
    required this.target,
    required this.unit,
  });

  @override
  Widget build(BuildContext context) {
    final progress = target > 0 ? (current / target).clamp(0.0, 1.0) : 0.0;

    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Row(
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            Text(
              label,
              style: const TextStyle(
                color: AppTheme.textSecondary,
                fontSize: 12,
              ),
            ),
            Text(
              '$current / $target $unit',
              style: const TextStyle(
                fontSize: 12,
                fontWeight: FontWeight.w600,
              ),
            ),
          ],
        ),
        const SizedBox(height: 6),
        LinearProgressIndicator(
          value: progress,
          backgroundColor: Colors.grey.shade200,
          valueColor:
              const AlwaysStoppedAnimation<Color>(AppTheme.primaryColor),
          borderRadius: BorderRadius.circular(4),
        ),
      ],
    );
  }
}
