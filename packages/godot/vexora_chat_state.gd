extends Node
class_name VexoraChatState
signal message_added(message: Dictionary)
var messages: Array[Dictionary]=[]
func add_message(role:String,content:String)->void:
 if not ["system","user","assistant"].has(role):
  push_error("Unsupported role")
  return
 if content.strip_edges().is_empty(): return
 var item:Dictionary={"role":role,"content":content}
 messages.append(item)
 message_added.emit(item)
