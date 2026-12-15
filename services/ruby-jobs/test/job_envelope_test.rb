require "minitest/autorun"
require_relative "../lib/vexora/job_envelope"
class JobEnvelopeTest < Minitest::Test
  def test_valid_envelope
    value=Vexora::JobEnvelope.parse(%q({"id":"1","type":"task","created_at":"now","payload":{}}))
    assert_equal "1", value["id"]
  end
end
