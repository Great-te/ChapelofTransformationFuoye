import 'package:flutter/material.dart';

import '../services/church_repository.dart';

class BranchesScreen extends StatefulWidget {
  const BranchesScreen({super.key});

  @override
  State<BranchesScreen> createState() => _BranchesScreenState();
}

class _BranchesScreenState extends State<BranchesScreen> {
  late Future<List<Map<String, dynamic>>> _future;

  @override
  void initState() {
    super.initState();
    _future = ChurchRepository.instance.branches();
  }

  Future<void> _reload() async {
    setState(() => _future = ChurchRepository.instance.branches());
    await _future;
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Our Campuses')),
      body: RefreshIndicator(
        onRefresh: _reload,
        child: FutureBuilder<List<Map<String, dynamic>>>(
          future: _future,
          builder: (context, snapshot) {
            if (snapshot.connectionState == ConnectionState.waiting) {
              return const Center(child: CircularProgressIndicator());
            }
            if (snapshot.hasError) return const _BranchMessage('Campus information could not be loaded. Pull down to retry.');
            final branches = snapshot.data ?? [];
            if (branches.isEmpty) return const _BranchMessage('Campus information will be available soon.');
            return ListView.separated(
              physics: const AlwaysScrollableScrollPhysics(),
              padding: const EdgeInsets.all(16),
              itemCount: branches.length,
              separatorBuilder: (_, __) => const SizedBox(height: 12),
              itemBuilder: (context, index) {
                final branch = branches[index];
                return Card(
                  child: Padding(
                    padding: const EdgeInsets.all(18),
                    child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                      Row(children: [
                        const Icon(Icons.location_on, color: Color(0xFF092B63)),
                        const SizedBox(width: 8),
                        Expanded(child: Text(branch['name']?.toString() ?? 'Chapel campus',
                          style: const TextStyle(fontWeight: FontWeight.w800, fontSize: 16))),
                        if (branch['is_main'] == true) const Chip(label: Text('Main campus')),
                      ]),
                      const SizedBox(height: 8),
                      Text(branch['location']?.toString() ?? ''),
                      if ((branch['service_time'] ?? '').toString().isNotEmpty) ...[
                        const SizedBox(height: 10),
                        Row(children: [
                          const Icon(Icons.schedule, size: 18),
                          const SizedBox(width: 8),
                          Text(branch['service_time'].toString()),
                        ]),
                      ],
                    ]),
                  ),
                );
              },
            );
          },
        ),
      ),
    );
  }
}

class _BranchMessage extends StatelessWidget {
  const _BranchMessage(this.message);
  final String message;

  @override
  Widget build(BuildContext context) => ListView(
    physics: const AlwaysScrollableScrollPhysics(),
    children: [const SizedBox(height: 180), Center(child: Padding(
      padding: const EdgeInsets.all(24), child: Text(message, textAlign: TextAlign.center),
    ))],
  );
}
