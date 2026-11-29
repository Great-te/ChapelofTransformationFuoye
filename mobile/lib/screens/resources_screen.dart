import 'package:flutter/material.dart';

import '../services/church_repository.dart';

class ResourcesScreen extends StatefulWidget {
  const ResourcesScreen({super.key});

  @override
  State<ResourcesScreen> createState() => _ResourcesScreenState();
}

class _ResourcesScreenState extends State<ResourcesScreen> {
  late Future<List<Map<String, dynamic>>> _future;

  @override
  void initState() {
    super.initState();
    _future = ChurchRepository.instance.materials();
  }

  Future<void> _reload() async {
    setState(() => _future = ChurchRepository.instance.materials());
    await _future;
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Sermons & Resources')),
      body: RefreshIndicator(
        onRefresh: _reload,
        child: FutureBuilder<List<Map<String, dynamic>>>(
          future: _future,
          builder: (context, snapshot) {
            if (snapshot.connectionState == ConnectionState.waiting) {
              return const Center(child: CircularProgressIndicator());
            }
            if (snapshot.hasError) return const _ResourceMessage('Resources could not be loaded. Pull down to retry.');
            final items = snapshot.data ?? [];
            if (items.isEmpty) return const _ResourceMessage('Sermons and study materials will appear here when published.');
            return ListView.separated(
              physics: const AlwaysScrollableScrollPhysics(),
              padding: const EdgeInsets.all(16),
              itemCount: items.length,
              separatorBuilder: (_, __) => const SizedBox(height: 10),
              itemBuilder: (context, index) {
                final item = items[index];
                return Card(
                  child: ListTile(
                    leading: const CircleAvatar(child: Icon(Icons.menu_book)),
                    title: Text(item['title']?.toString() ?? 'Church resource',
                      style: const TextStyle(fontWeight: FontWeight.w700)),
                    subtitle: Text([
                      if ((item['category'] ?? '').toString().isNotEmpty) item['category'].toString(),
                      if ((item['description'] ?? '').toString().isNotEmpty) item['description'].toString(),
                    ].join(' • ')),
                    trailing: const Icon(Icons.open_in_new),
                    onTap: () {
                      final url = item['file_url']?.toString() ?? '';
                      if (url.isEmpty) {
                        ScaffoldMessenger.of(context).showSnackBar(
                          const SnackBar(content: Text('No resource link is available yet.')),
                        );
                      } else {
                        ScaffoldMessenger.of(context).showSnackBar(
                          const SnackBar(content: Text('Open this resource from the Chapel website for now.')),
                        );
                      }
                    },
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

class _ResourceMessage extends StatelessWidget {
  const _ResourceMessage(this.message);
  final String message;

  @override
  Widget build(BuildContext context) => ListView(
    physics: const AlwaysScrollableScrollPhysics(),
    children: [const SizedBox(height: 180), Center(child: Padding(
      padding: const EdgeInsets.all(24), child: Text(message, textAlign: TextAlign.center),
    ))],
  );
}
