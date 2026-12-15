summarise_vexora_usage <- function(events) {
 required <- c("provider","tokens","created_at")
 missing <- setdiff(required,names(events))
 if(length(missing)) stop(paste("Missing columns:",paste(missing,collapse=",")))
 aggregate(tokens~provider,data=events,FUN=function(x)sum(x,na.rm=TRUE))
}
