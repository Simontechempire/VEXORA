#[derive(Debug,Clone,PartialEq,Eq)]
pub enum Role{System,User,Assistant}
#[derive(Debug,Clone,PartialEq,Eq)]
pub struct Message{pub role:Role,pub content:String}
impl Message{pub fn new(role:Role,content:impl Into<String>)->Result<Self,&'static str>{let content=content.into();if content.trim().is_empty(){return Err("empty message")}Ok(Self{role,content})}}
#[cfg(test)]mod tests{use super::*;#[test]fn rejects_blank(){assert!(Message::new(Role::User," ").is_err());}}
