import 'dart:convert';
import 'package:http/http.dart' as http;
import '../models/chat_message.dart';
class VexoraApi {
  VexoraApi(this.baseUrl);
  final String baseUrl;
  Future<String> health() async {
    final r=await http.get(Uri.parse('$baseUrl/health'));
    if(r.statusCode!=200) throw Exception('VEXORA unavailable');
    return r.body;
  }
  Future<String> chat(String provider,List<ChatMessage> messages) async {
    final r=await http.post(Uri.parse('$baseUrl/api/chat'),headers:{'content-type':'application/json'},body:jsonEncode({'provider':provider,'messages':messages.map((m)=>m.toJson()).toList()}));
    if(r.statusCode<200 || r.statusCode>=300) throw Exception('API error');
    return (jsonDecode(r.body) as Map<String,dynamic>)['answer'] as String;
  }
}
