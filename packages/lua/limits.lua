local M={}
function M.allow(bucket,now,limit,window)
 assert(type(bucket)=="table" and type(now)=="number")
 bucket.started=bucket.started or now;bucket.count=bucket.count or 0
 if now-bucket.started>=window then bucket.started=now;bucket.count=0 end
 if bucket.count>=limit then return false,math.max(0,window-(now-bucket.started)) end
 bucket.count=bucket.count+1;return true,0
end
return M
