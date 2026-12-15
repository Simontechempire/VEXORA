import Foundation
public struct ChatMessage: Codable, Sendable {
  public let role:String
  public let content:String
  public init(role:String,content:String) { precondition(["system","user","assistant"].contains(role) && !content.isEmpty); self.role=role; self.content=content }
}
