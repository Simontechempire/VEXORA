function total=token_cost(tokens,price_per_million)
% Estimate cost from a caller-supplied current provider price.
validateattributes(tokens,{"numeric"},{"scalar","nonnegative","finite"});
validateattributes(price_per_million,{"numeric"},{"scalar","nonnegative","finite"});
total=(tokens/1e6)*price_per_million;
end
