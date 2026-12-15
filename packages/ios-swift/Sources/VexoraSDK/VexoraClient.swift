import Foundation
public struct VexoraClient: Sendable {
 public let baseURL: URL
 public init(baseURL: URL) { self.baseURL=baseURL }
 public func isHealthy() async throws -> Bool {
  let (_,response)=try await URLSession.shared.data(from:baseURL.appending(path:"/health"))
  return (response as? HTTPURLResponse)?.statusCode == 200
 }
}
