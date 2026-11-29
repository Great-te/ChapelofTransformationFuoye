import 'package:flutter/material.dart';

import '../services/church_repository.dart';
import '../theme/chapel_theme.dart';
import '../widgets/section_heading.dart';
import 'events_screen.dart';

class HomeScreen extends StatefulWidget {
  const HomeScreen({super.key});

  @override
  State<HomeScreen> createState() => _HomeScreenState();
}

class _HomeScreenState extends State<HomeScreen> {
  late Future<List<Map<String, dynamic>>> _events;

  @override
  void initState() {
    super.initState();
    _events = ChurchRepository.instance.events();
  }

  Future<void> _refresh() async {
    setState(() => _events = ChurchRepository.instance.events());
    await _events;
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: RefreshIndicator(
        onRefresh: _refresh,
        child: CustomScrollView(
          physics: const AlwaysScrollableScrollPhysics(),
          slivers: [
            SliverAppBar(
              pinned: true,
              expandedHeight: 245,
              title: const Text('Chapel of Transformation'),
              flexibleSpace: FlexibleSpaceBar(
                background: Container(
                  decoration: const BoxDecoration(
                    gradient: LinearGradient(
                      colors: [ChapelTheme.navy, Color(0xFF174B91)],
                      begin: Alignment.topLeft,
                      end: Alignment.bottomRight,
                    ),
                  ),
                  child: SafeArea(
                    child: Padding(
                      padding: const EdgeInsets.fromLTRB(24, 72, 24, 24),
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Image.asset('assets/images/chapel_logo.png', height: 54, errorBuilder: (_, __, ___) =>
                            const Icon(Icons.church, color: ChapelTheme.gold, size: 48)),
                          const Spacer(),
                          const Text('Welcome Home', style: TextStyle(
                            color: Colors.white, fontSize: 29, fontWeight: FontWeight.w800,
                          )),
                          const SizedBox(height: 6),
                          const Text('Growing in faith. Living in purpose. Transforming lives.',
                            style: TextStyle(color: Colors.white70, fontSize: 14)),
                        ],
                      ),
                    ),
                  ),
                ),
              ),
            ),
            SliverToBoxAdapter(
              child: Padding(
                padding: const EdgeInsets.all(20),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    const SectionHeading('You are welcome', subtitle: 'A place to worship, grow and serve together.'),
                    Container(
                      width: double.infinity,
                      padding: const EdgeInsets.all(18),
                      decoration: BoxDecoration(
                        color: Colors.white,
                        borderRadius: BorderRadius.circular(18),
                        border: Border.all(color: ChapelTheme.gold.withValues(alpha: .55)),
                      ),
                      child: const Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text('Sunday Worship', style: TextStyle(fontWeight: FontWeight.w800, fontSize: 17)),
                          SizedBox(height: 6),
                          Text('Join us at our campus fellowships for a time of praise, prayer and the Word.'),
                        ],
                      ),
                    ),
                    const SizedBox(height: 26),
                    const SectionHeading('Upcoming events', subtitle: 'Stay connected with what is happening.'),
                    FutureBuilder<List<Map<String, dynamic>>>(
                      future: _events,
                      builder: (context, snapshot) {
                        if (snapshot.connectionState == ConnectionState.waiting) {
                          return const Center(child: Padding(
                            padding: EdgeInsets.all(24), child: CircularProgressIndicator(),
                          ));
                        }
                        if (snapshot.hasError) {
                          return _MessageCard(message: 'Events could not be loaded. Pull down to try again.');
                        }
                        final items = snapshot.data ?? [];
                        if (items.isEmpty) return const _MessageCard(message: 'New events will appear here soon.');
                        return Column(
                          children: items.take(3).map((event) => _EventCard(event: event)).toList(),
                        );
                      },
                    ),
                    const SizedBox(height: 28),
                    const SectionHeading('Our mission', subtitle: 'Know Christ, grow in Him and make Him known.'),
                  ],
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }
}

class _EventCard extends StatelessWidget {
  const _EventCard({required this.event});
  final Map<String, dynamic> event;

  @override
  Widget build(BuildContext context) {
    final date = DateTime.tryParse(event['event_date']?.toString() ?? '');
    return Card(
      margin: const EdgeInsets.only(bottom: 10),
      child: ListTile(
        leading: const CircleAvatar(backgroundColor: Color(0xFFFFF3CC), child: Icon(Icons.event, color: ChapelTheme.navy)),
        title: Text(event['title']?.toString() ?? 'Church event', style: const TextStyle(fontWeight: FontWeight.w700)),
        subtitle: Text([
          if (date != null) MaterialLocalizations.of(context).formatMediumDate(date),
          if ((event['location'] ?? '').toString().isNotEmpty) event['location'].toString(),
        ].join(' • ')),
      ),
    );
  }
}

class _MessageCard extends StatelessWidget {
  const _MessageCard({required this.message});
  final String message;

  @override
  Widget build(BuildContext context) => Card(
    child: Padding(padding: const EdgeInsets.all(18), child: Text(message)),
  );
}
