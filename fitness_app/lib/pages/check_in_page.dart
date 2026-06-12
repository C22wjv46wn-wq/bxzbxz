import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../providers/fitness_provider.dart';
import '../models/strength_record.dart';
import '../models/cardio_record.dart';
import '../utils/theme.dart';
import '../utils/date_utils.dart' as utils;

class CheckInPage extends StatefulWidget {
  const CheckInPage({super.key});

  @override
  State<CheckInPage> createState() => _CheckInPageState();
}

class _CheckInPageState extends State<CheckInPage>
    with SingleTickerProviderStateMixin {
  late TabController _tabController;

  @override
  void initState() {
    super.initState();
    _tabController = TabController(length: 2, vsync: this);
  }

  @override
  void dispose() {
    _tabController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('健身打卡'),
        bottom: TabBar(
          controller: _tabController,
          indicatorColor: Colors.white,
          labelColor: Colors.white,
          unselectedLabelColor: Colors.white70,
          tabs: const [
            Tab(text: '力量训练'),
            Tab(text: '有氧/拉伸'),
          ],
        ),
      ),
      body: TabBarView(
        controller: _tabController,
        children: const [
          _StrengthTrainingTab(),
          _CardioTrainingTab(),
        ],
      ),
    );
  }
}

// 力量训练标签页
class _StrengthTrainingTab extends StatefulWidget {
  const _StrengthTrainingTab();

  @override
  State<_StrengthTrainingTab> createState() => _StrengthTrainingTabState();
}

class _StrengthTrainingTabState extends State<_StrengthTrainingTab> {
  final _formKey = GlobalKey<FormState>();
  String _selectedBodyPart = '胸';
  String _actionName = '';
  int _sets = 3;
  int _reps = 12;
  double _weight = 0;
  final _noteController = TextEditingController();

  final List<String> _bodyParts = ['胸', '背', '肩', '臂', '腿', '核心'];
  final List<String> _commonActions = [
    '俯卧撑',
    '深蹲',
    '弓步蹲',
    '平板支撑',
    '臀桥',
    '卷腹',
    '引体向上',
    '哑铃划船'
  ];

  @override
  void dispose() {
    _noteController.dispose();
    super.dispose();
  }

  void _addRecord() {
    if (_formKey.currentState!.validate()) {
      final provider = context.read<FitnessProvider>();
      final record = StrengthRecord(
        date: provider.selectedDate,
        bodyPart: _selectedBodyPart,
        actionName: _actionName,
        sets: _sets,
        reps: _reps,
        weight: _weight,
        note: _noteController.text.isEmpty ? null : _noteController.text,
      );

      provider.addStrengthRecord(record);

      // 重置表单
      setState(() {
        _actionName = '';
        _sets = 3;
        _reps = 12;
        _weight = 0;
        _noteController.clear();
      });

      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(
          content: Text('添加成功'),
          backgroundColor: AppTheme.successColor,
          duration: Duration(seconds: 1),
        ),
      );
    }
  }

  @override
  Widget build(BuildContext context) {
    return Consumer<FitnessProvider>(
      builder: (context, provider, child) {
        return Column(
          children: [
            // 录入表单
            Expanded(
              child: SingleChildScrollView(
                padding: const EdgeInsets.all(16),
                child: Form(
                  key: _formKey,
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      // 训练部位选择
                      const Text(
                        '训练部位',
                        style: TextStyle(fontWeight: FontWeight.w600),
                      ),
                      const SizedBox(height: 8),
                      Wrap(
                        spacing: 8,
                        children: _bodyParts.map((part) {
                          final isSelected = part == _selectedBodyPart;
                          return ChoiceChip(
                            label: Text(part),
                            selected: isSelected,
                            selectedColor: AppTheme.primaryColor,
                            labelStyle: TextStyle(
                              color: isSelected ? Colors.white : null,
                            ),
                            onSelected: (selected) {
                              if (selected) {
                                setState(() => _selectedBodyPart = part);
                              }
                            },
                          );
                        }).toList(),
                      ),
                      const SizedBox(height: 20),

                      // 动作名称
                      const Text(
                        '动作名称',
                        style: TextStyle(fontWeight: FontWeight.w600),
                      ),
                      const SizedBox(height: 8),
                      Autocomplete<String>(
                        optionsBuilder: (textEditingValue) {
                          if (textEditingValue.text.isEmpty) {
                            return _commonActions;
                          }
                          return _commonActions.where((action) => action
                              .contains(textEditingValue.text));
                        },
                        onSelected: (value) {
                          setState(() => _actionName = value);
                        },
                        fieldViewBuilder:
                            (context, controller, focusNode, onSubmitted) {
                          return TextFormField(
                            controller: controller,
                            focusNode: focusNode,
                            decoration: const InputDecoration(
                              hintText: '输入或选择动作名称',
                            ),
                            validator: (value) {
                              if (value == null || value.isEmpty) {
                                return '请输入动作名称';
                              }
                              _actionName = value;
                              return null;
                            },
                          );
                        },
                      ),
                      const SizedBox(height: 20),

                      // 组数和次数
                      Row(
                        children: [
                          Expanded(
                            child: Column(
                              crossAxisAlignment: CrossAxisAlignment.start,
                              children: [
                                const Text(
                                  '组数',
                                  style:
                                      TextStyle(fontWeight: FontWeight.w600),
                                ),
                                const SizedBox(height: 8),
                                _NumberSelector(
                                  value: _sets,
                                  min: 1,
                                  max: 10,
                                  onChanged: (v) => setState(() => _sets = v),
                                ),
                              ],
                            ),
                          ),
                          const SizedBox(width: 16),
                          Expanded(
                            child: Column(
                              crossAxisAlignment: CrossAxisAlignment.start,
                              children: [
                                const Text(
                                  '次数',
                                  style:
                                      TextStyle(fontWeight: FontWeight.w600),
                                ),
                                const SizedBox(height: 8),
                                _NumberSelector(
                                  value: _reps,
                                  min: 1,
                                  max: 100,
                                  onChanged: (v) => setState(() => _reps = v),
                                ),
                              ],
                            ),
                          ),
                          const SizedBox(width: 16),
                          Expanded(
                            child: Column(
                              crossAxisAlignment: CrossAxisAlignment.start,
                              children: [
                                const Text(
                                  '负重(kg)',
                                  style:
                                      TextStyle(fontWeight: FontWeight.w600),
                                ),
                                const SizedBox(height: 8),
                                _NumberSelector(
                                  value: _weight.toInt(),
                                  min: 0,
                                  max: 500,
                                  step: 5,
                                  onChanged: (v) =>
                                      setState(() => _weight = v.toDouble()),
                                ),
                              ],
                            ),
                          ),
                        ],
                      ),
                      const SizedBox(height: 20),

                      // 备注
                      const Text(
                        '备注（选填）',
                        style: TextStyle(fontWeight: FontWeight.w600),
                      ),
                      const SizedBox(height: 8),
                      TextFormField(
                        controller: _noteController,
                        maxLength: 100,
                        decoration: const InputDecoration(
                          hintText: '添加备注...',
                        ),
                      ),
                      const SizedBox(height: 20),

                      // 添加按钮
                      SizedBox(
                        width: double.infinity,
                        child: ElevatedButton.icon(
                          onPressed: _addRecord,
                          icon: const Icon(Icons.add),
                          label: const Text('添加当前动作'),
                        ),
                      ),
                    ],
                  ),
                ),
              ),
            ),

            // 已添加动作列表
            if (provider.strengthRecords.isNotEmpty)
              Container(
                decoration: BoxDecoration(
                  color: Colors.white,
                  boxShadow: [
                    BoxShadow(
                      color: Colors.black.withOpacity(0.1),
                      blurRadius: 8,
                      offset: const Offset(0, -2),
                    ),
                  ],
                ),
                child: Column(
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    Padding(
                      padding: const EdgeInsets.all(12),
                      child: Row(
                        children: [
                          const Text(
                            '已添加动作',
                            style: TextStyle(fontWeight: FontWeight.bold),
                          ),
                          const Spacer(),
                          Text(
                            '${provider.strengthRecords.length}条',
                            style: const TextStyle(
                              color: AppTheme.textSecondary,
                            ),
                          ),
                        ],
                      ),
                    ),
                    SizedBox(
                      height: 100,
                      child: ListView.builder(
                        scrollDirection: Axis.horizontal,
                        padding: const EdgeInsets.symmetric(horizontal: 12),
                        itemCount: provider.strengthRecords.length,
                        itemBuilder: (context, index) {
                          final record = provider.strengthRecords[index];
                          return _StrengthRecordCard(
                            record: record,
                            onDelete: () =>
                                provider.deleteStrengthRecord(record.id!),
                          );
                        },
                      ),
                    ),
                    const SizedBox(height: 16),
                  ],
                ),
              ),
          ],
        );
      },
    );
  }
}

// 有氧/拉伸训练标签页
class _CardioTrainingTab extends StatefulWidget {
  const _CardioTrainingTab();

  @override
  State<_CardioTrainingTab> createState() => _CardioTrainingTabState();
}

class _CardioTrainingTabState extends State<_CardioTrainingTab> {
  final _formKey = GlobalKey<FormState>();
  String _selectedType = '有氧';
  int _duration = 30;
  int _calories = 200;
  final _noteController = TextEditingController();

  final List<String> _cardioTypes = ['有氧', 'HIIT', '拉伸', '其他'];

  @override
  void dispose() {
    _noteController.dispose();
    super.dispose();
  }

  void _addRecord() {
    if (_formKey.currentState!.validate()) {
      final provider = context.read<FitnessProvider>();
      final record = CardioRecord(
        date: provider.selectedDate,
        cardioType: _selectedType,
        duration: _duration,
        calories: _calories,
        note: _noteController.text.isEmpty ? null : _noteController.text,
      );

      provider.addCardioRecord(record);

      // 重置表单
      setState(() {
        _duration = 30;
        _calories = 200;
        _noteController.clear();
      });

      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(
          content: Text('添加成功'),
          backgroundColor: AppTheme.successColor,
          duration: Duration(seconds: 1),
        ),
      );
    }
  }

  @override
  Widget build(BuildContext context) {
    return Consumer<FitnessProvider>(
      builder: (context, provider, child) {
        return Column(
          children: [
            Expanded(
              child: SingleChildScrollView(
                padding: const EdgeInsets.all(16),
                child: Form(
                  key: _formKey,
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      // 运动类型选择
                      const Text(
                        '运动类型',
                        style: TextStyle(fontWeight: FontWeight.w600),
                      ),
                      const SizedBox(height: 8),
                      Wrap(
                        spacing: 8,
                        children: _cardioTypes.map((type) {
                          final isSelected = type == _selectedType;
                          return ChoiceChip(
                            label: Text(type),
                            selected: isSelected,
                            selectedColor: AppTheme.primaryColor,
                            labelStyle: TextStyle(
                              color: isSelected ? Colors.white : null,
                            ),
                            onSelected: (selected) {
                              if (selected) {
                                setState(() => _selectedType = type);
                              }
                            },
                          );
                        }).toList(),
                      ),
                      const SizedBox(height: 20),

                      // 时长
                      const Text(
                        '运动时长（分钟）',
                        style: TextStyle(fontWeight: FontWeight.w600),
                      ),
                      const SizedBox(height: 8),
                      Slider(
                        value: _duration.toDouble(),
                        min: 1,
                        max: 300,
                        divisions: 299,
                        label: '$_duration 分钟',
                        onChanged: (value) {
                          setState(() => _duration = value.toInt());
                        },
                      ),
                      Center(
                        child: Text(
                          '$_duration 分钟',
                          style: const TextStyle(
                            fontSize: 24,
                            fontWeight: FontWeight.bold,
                            color: AppTheme.primaryColor,
                          ),
                        ),
                      ),
                      const SizedBox(height: 20),

                      // 卡路里
                      const Text(
                        '消耗卡路里（kcal）',
                        style: TextStyle(fontWeight: FontWeight.w600),
                      ),
                      const SizedBox(height: 8),
                      Slider(
                        value: _calories.toDouble(),
                        min: 1,
                        max: 2000,
                        divisions: 1999,
                        label: '$_calories kcal',
                        activeColor: Colors.orange,
                        onChanged: (value) {
                          setState(() => _calories = value.toInt());
                        },
                      ),
                      Center(
                        child: Text(
                          '$_calories kcal',
                          style: const TextStyle(
                            fontSize: 24,
                            fontWeight: FontWeight.bold,
                            color: Colors.orange,
                          ),
                        ),
                      ),
                      const SizedBox(height: 20),

                      // 备注
                      const Text(
                        '备注（选填）',
                        style: TextStyle(fontWeight: FontWeight.w600),
                      ),
                      const SizedBox(height: 8),
                      TextFormField(
                        controller: _noteController,
                        maxLength: 100,
                        decoration: const InputDecoration(
                          hintText: '添加备注...',
                        ),
                      ),
                      const SizedBox(height: 20),

                      // 添加按钮
                      SizedBox(
                        width: double.infinity,
                        child: ElevatedButton.icon(
                          onPressed: _addRecord,
                          icon: const Icon(Icons.add),
                          label: const Text('记录运动'),
                        ),
                      ),
                    ],
                  ),
                ),
              ),
            ),

            // 已添加记录列表
            if (provider.cardioRecords.isNotEmpty)
              Container(
                decoration: BoxDecoration(
                  color: Colors.white,
                  boxShadow: [
                    BoxShadow(
                      color: Colors.black.withOpacity(0.1),
                      blurRadius: 8,
                      offset: const Offset(0, -2),
                    ),
                  ],
                ),
                child: Column(
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    Padding(
                      padding: const EdgeInsets.all(12),
                      child: Row(
                        children: [
                          const Text(
                            '已添加记录',
                            style: TextStyle(fontWeight: FontWeight.bold),
                          ),
                          const Spacer(),
                          Text(
                            '${provider.cardioRecords.length}条',
                            style: const TextStyle(
                              color: AppTheme.textSecondary,
                            ),
                          ),
                        ],
                      ),
                    ),
                    SizedBox(
                      height: 80,
                      child: ListView.builder(
                        scrollDirection: Axis.horizontal,
                        padding: const EdgeInsets.symmetric(horizontal: 12),
                        itemCount: provider.cardioRecords.length,
                        itemBuilder: (context, index) {
                          final record = provider.cardioRecords[index];
                          return _CardioRecordCard(
                            record: record,
                            onDelete: () =>
                                provider.deleteCardioRecord(record.id!),
                          );
                        },
                      ),
                    ),
                    const SizedBox(height: 16),
                  ],
                ),
              ),
          ],
        );
      },
    );
  }
}

// 数字选择器组件
class _NumberSelector extends StatelessWidget {
  final int value;
  final int min;
  final int max;
  final int step;
  final Function(int) onChanged;

  const _NumberSelector({
    required this.value,
    required this.min,
    required this.max,
    this.step = 1,
    required this.onChanged,
  });

  @override
  Widget build(BuildContext context) {
    return Container(
      decoration: BoxDecoration(
        border: Border.all(color: Colors.grey.shade300),
        borderRadius: BorderRadius.circular(12),
      ),
      child: Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          IconButton(
            icon: const Icon(Icons.remove),
            onPressed: value > min
                ? () => onChanged((value - step).clamp(min, max))
                : null,
          ),
          SizedBox(
            width: 40,
            child: Text(
              '$value',
              textAlign: TextAlign.center,
              style: const TextStyle(
                fontSize: 16,
                fontWeight: FontWeight.bold,
              ),
            ),
          ),
          IconButton(
            icon: const Icon(Icons.add),
            onPressed: value < max
                ? () => onChanged((value + step).clamp(min, max))
                : null,
          ),
        ],
      ),
    );
  }
}

// 力量记录卡片
class _StrengthRecordCard extends StatelessWidget {
  final StrengthRecord record;
  final VoidCallback onDelete;

  const _StrengthRecordCard({
    required this.record,
    required this.onDelete,
  });

  @override
  Widget build(BuildContext context) {
    return Container(
      width: 140,
      margin: const EdgeInsets.only(right: 8),
      padding: const EdgeInsets.all(12),
      decoration: BoxDecoration(
        color: AppTheme.primaryColor.withOpacity(0.1),
        borderRadius: BorderRadius.circular(12),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        mainAxisAlignment: MainAxisAlignment.spaceBetween,
        children: [
          Row(
            children: [
              Expanded(
                child: Text(
                  record.actionName,
                  style: const TextStyle(
                    fontWeight: FontWeight.w600,
                    fontSize: 13,
                  ),
                  overflow: TextOverflow.ellipsis,
                ),
              ),
              GestureDetector(
                onTap: onDelete,
                child: const Icon(
                  Icons.close,
                  size: 16,
                  color: AppTheme.textSecondary,
                ),
              ),
            ],
          ),
          Text(
            '${record.sets}组×${record.reps}次',
            style: const TextStyle(
              color: AppTheme.textSecondary,
              fontSize: 12,
            ),
          ),
          Text(
            record.weight > 0 ? '${record.weight}kg' : '徒手',
            style: const TextStyle(
              color: AppTheme.primaryColor,
              fontSize: 12,
              fontWeight: FontWeight.w600,
            ),
          ),
        ],
      ),
    );
  }
}

// 有氧记录卡片
class _CardioRecordCard extends StatelessWidget {
  final CardioRecord record;
  final VoidCallback onDelete;

  const _CardioRecordCard({
    required this.record,
    required this.onDelete,
  });

  @override
  Widget build(BuildContext context) {
    return Container(
      width: 140,
      margin: const EdgeInsets.only(right: 8),
      padding: const EdgeInsets.all(12),
      decoration: BoxDecoration(
        color: Colors.orange.withOpacity(0.1),
        borderRadius: BorderRadius.circular(12),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        mainAxisAlignment: MainAxisAlignment.spaceBetween,
        children: [
          Row(
            children: [
              Expanded(
                child: Text(
                  record.cardioType,
                  style: const TextStyle(
                    fontWeight: FontWeight.w600,
                    fontSize: 13,
                  ),
                ),
              ),
              GestureDetector(
                onTap: onDelete,
                child: const Icon(
                  Icons.close,
                  size: 16,
                  color: AppTheme.textSecondary,
                ),
              ),
            ],
          ),
          Text(
            '${record.duration}分钟',
            style: const TextStyle(
              color: AppTheme.textSecondary,
              fontSize: 12,
            ),
          ),
          Text(
            '${record.calories}kcal',
            style: const TextStyle(
              color: Colors.orange,
              fontSize: 12,
              fontWeight: FontWeight.w600,
            ),
          ),
        ],
      ),
    );
  }
}
