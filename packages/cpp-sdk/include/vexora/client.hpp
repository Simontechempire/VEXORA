#pragma once
#include <string>
#include <stdexcept>
#include <utility>
namespace vexora {
struct Message { std::string role; std::string content; };
class Client { std::string base_; public: explicit Client(std::string base):base_(std::move(base)){if(base_.empty())throw std::invalid_argument("base URL required");} const std::string& base_url()const noexcept{return base_;} };
}
