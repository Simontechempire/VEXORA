require "json"
module Vexora
  class JobEnvelope
    REQUIRED = %w[id type created_at payload].freeze
    def self.parse(raw)
      value = JSON.parse(raw)
      missing = REQUIRED.reject { |key| value.key?(key) }
      raise ArgumentError, "Missing required job fields" unless missing.empty?
      raise ArgumentError, "payload must be an object" unless value["payload"].is_a?(Hash)
      value
    end
  end
end
