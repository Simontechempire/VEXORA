package ai.vexora.mobile
data class ChatMessage(val role:String,val content:String) { init { require(role in setOf("system","user","assistant")); require(content.isNotBlank()) } }
