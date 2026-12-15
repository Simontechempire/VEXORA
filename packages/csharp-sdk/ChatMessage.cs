namespace Vexora.SDK;
public sealed record ChatMessage(string Role,string Content) {
 public bool IsValid => new[]{"system","user","assistant"}.Contains(Role) && !string.IsNullOrWhiteSpace(Content);
}
