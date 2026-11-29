import 'package:flutter/material.dart';

import '../services/church_repository.dart';
import '../theme/chapel_theme.dart';

class EventsScreen extends StatefulWidget {
  const EventsScreen({super.key});

  @override
  State<EventsScreen> createState() => _EventsScreenState();
}

class _EventsScreenState extends State<EventsScreen> {
  late Future<List<Map<String, dynamic>>> _future;

  @override
  void initState() {
    super.initState();
    _future = ChurchRepository.instance.events();
  }

  Future<void> _reload() async {
    setState(() => _future = ChurchRepository.instance.events());
    await _future;
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Events & Announcements')),
      body: RefreshIndicator(
        onRefresh: _reload,
        child: FutureBuilder<List<Map<String, dynamic>>>(
          future: _future,
          builder: (context, snapshot) {
            if (snapshot.connectionState == ConnectionState.waiting) {
              return const Center(child: CircularProgressIndicator());
            }
            if (snapshot.hasError) return _EmptyState(message: 'Unable to load events. Pull down to retry.');
            final events = snapshot.data ?? [];
            if (events.isEmpty) return const _EmptyState(message: 'There are no events published yet.');
            return ListView.separated(
              physics: const AlwaysScrollableScrollPhysics(),
              padding: const EdgeInsets.all(16),
              itemCount: events.length,
              separatorBuilder: (_, __) => const SizedBox(height: 12),
              itemBuilder: (context, index) {
                final event = events[index];
                final date = DateTime.tryParse(event['event_date']?.toString() ?? '');
                return Card(
                  clipBehavior: Clip.antiAlias,
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      if ((event['image_url'] ?? '').toString().isNotEmpty)
                        Image.network(event['image_url'].toString(), height: 170, width: double.infinity, fit: BoxFit.cover,
                          errorBuilder: (_, __, ___) => const SizedBox.shrink()),
                      Padding(
                        padding: const EdgeInsets.all(16),
                        child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                          Text(event['title']?.toString() ?? 'Church event',
                            style: Theme.of(context).textTheme.titleMedium?.copyWith(fontWeight: FontWeight.w800)),
                          if (date != null) Padding(
                            padding: const EdgeInsets.only(top: 6),
                            child: Text(MaterialLocalizations.of(context).formatMediumDate(date),
                              style: const TextStyle(color: ChapelTheme.navy, fontWeight: FontWeight.w600)),
                          ),
                          if ((event['location'] ?? '').toString().isNotEmpty)
                            Text(event['location'].toString()),
                          if ((event['description'] ?? '').toString().isNotEmpty) ...[
                            const SizedBox(height: 8),
                            Text(event['description'].toString()),
                          ],
                        ]),
                      ),
                    ],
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

class _EmptyState extends StatelessWidget {
  const _EmptyState({required this.message});
  final String message;

  @override
  Widget build(BuildContext context) => ListView(
    physics: const AlwaysScrollableScrollPhysics(),
    children: [const SizedBox(height: 180), Center(child: Padding(
      padding: const EdgeInsets.all(24), child: Text(message, textAlign: TextAlign.center),
    ))],
  );
}
