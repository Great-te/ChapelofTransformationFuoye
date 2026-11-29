import 'package:supabase_flutter/supabase_flutter.dart';

class ChurchRepository {
  ChurchRepository._();
  static final instance = ChurchRepository._();
  final SupabaseClient _client = Supabase.instance.client;

  Future<List<Map<String, dynamic>>> _read(
    String table, {
    String orderBy = 'created_at',
    bool ascending = false,
    int limit = 30,
  }) async {
    final rows = await _client
        .from(table)
        .select()
        .order(orderBy, ascending: ascending)
        .limit(limit);
    return List<Map<String, dynamic>>.from(rows);
  }

  Future<List<Map<String, dynamic>>> events() =>
      _read('events', orderBy: 'event_date');

  Future<List<Map<String, dynamic>>> branches() =>
      _read('branches', orderBy: 'display_order', ascending: true);

  Future<List<Map<String, dynamic>>> services() =>
      _read('service_times', orderBy: 'display_order', ascending: true);

  Future<List<Map<String, dynamic>>> leaders() =>
      _read('leaders', orderBy: 'display_order', ascending: true);

  Future<List<Map<String, dynamic>>> gallery() =>
      _read('gallery_images');

  Future<List<Map<String, dynamic>>> materials() =>
      _read('materials');

  Future<Map<String, String>> siteContent() async {
    final rows = await _client.from('site_content').select('key,value');
    return {
      for (final row in rows)
        (row['key'] as String): (row['value'] as String? ?? ''),
    };
  }
}
