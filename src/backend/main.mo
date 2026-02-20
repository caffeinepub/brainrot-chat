import Runtime "mo:core/Runtime";
import Map "mo:core/Map";
import List "mo:core/List";
import Set "mo:core/Set";
import Nat "mo:core/Nat";
import Text "mo:core/Text";
import Order "mo:core/Order";
import Array "mo:core/Array";
import Iter "mo:core/Iter";
import Principal "mo:core/Principal";
import Time "mo:core/Time";
import MixinStorage "blob-storage/Mixin";
import Storage "blob-storage/Storage";

actor {
  include MixinStorage();

  type Like = {
    memeId : Nat;
    sender : Principal;
    count : Nat;
  };

  type Message = {
    sender : Principal;
    text : Text;
    memeId : ?Nat;
    timestamp : Nat;
  };

  type ChatSession = {
    user1 : Principal;
    user2 : Principal;
    messages : List.List<Message>;
    startTime : Nat;
    endTime : ?Nat;
  };

  type QueueEntry = {
    user : Principal;
    timestamp : Nat;
  };

  type Meme = {
    id : Nat;
    caption : Text;
    blob : Storage.ExternalBlob;
    uploadTime : Nat;
  };

  type Report = {
    reported : Principal;
    timestamp : Nat;
  };

  module Like {
    public func compare(like1 : Like, like2 : Like) : Order.Order {
      let cmp = Nat.compare(like1.count, like2.count);
      if (cmp == #equal) {
        return Principal.compare(like1.sender, like2.sender);
      };
      cmp;
    };
  };

  let chatQueue = List.empty<QueueEntry>();
  let activeChats = Map.empty<Principal, ChatSession>();
  let reportedUsers = Set.empty<Principal>();
  let likes = Map.empty<Text, Nat>();
  let memes = Map.empty<Nat, Meme>();
  var nextMemeId = 0;

  public shared ({ caller }) func enqueue() : async () {
    for (entry in chatQueue.values()) {
      if (entry.user == caller) {
        Runtime.trap("User is already in queue.");
      };
    };

    if (activeChats.containsKey(caller)) {
      Runtime.trap("User has an active chat.");
    };

    chatQueue.add({ user = caller; timestamp = Time.now().toNat() });
  };

  public shared ({ caller }) func dequeue() : async Principal {
    switch (chatQueue.first()) {
      case (?firstEntry) {
        if (firstEntry.user == caller) {
          Runtime.trap("User is already first in queue.");
        };
      };
      case (null) {};
    };

    if (chatQueue.isEmpty()) {
      Runtime.trap("Cannot dequeue last entry.");
    };

    let firstEntry = switch (chatQueue.first()) {
      case (?entry) { entry };
      case (null) { Runtime.trap("Queue is empty.") };
    };

    ignore chatQueue.removeLast();
    firstEntry.user;
  };

  public shared ({ caller }) func startChat(user1 : Principal, user2 : Principal) : async () {
    if (user1 == user2) {
      Runtime.trap("Cannot match the same user.");
    };

    if (activeChats.containsKey(user1) or activeChats.containsKey(user2)) {
      Runtime.trap("Active chat session already exists.");
    };

    let newSession : ChatSession = {
      user1;
      user2;
      messages = List.empty<Message>();
      startTime = Time.now().toNat();
      endTime = null;
    };

    activeChats.add(user1, newSession);
    activeChats.add(user2, newSession);
  };

  public shared ({ caller }) func sendMessage(chatId : Principal, message : Message) : async () {
    switch (activeChats.get(chatId)) {
      case (null) { Runtime.trap("No active chat found.") };
      case (?chatSession) {
        chatSession.messages.add(message);
        activeChats.add(chatId, chatSession);
      };
    };
  };

  public shared ({ caller }) func likeMeme(memeId : Nat) : async Nat {
    if (memes.get(memeId) == null) {
      Runtime.trap("Meme does not exist");
    };

    switch (likes.get(caller.toText())) {
      case (?currentLikes) {
        let newCount = currentLikes + 1;
        likes.add(caller.toText(), newCount);
        newCount;
      };
      case (null) {
        likes.add(caller.toText(), 1);
        1;
      };
    };
  };

  public shared ({ caller }) func reportUser(reported : Principal) : async () {
    if (caller == reported) {
      Runtime.trap("Cannot report yourself.");
    };

    reportedUsers.add(reported);
  };

  public query ({ caller }) func getQueuedUsers() : async [Principal] {
    chatQueue.values().toArray().map(func(entry) { entry.user });
  };

  public shared ({ caller }) func finishChat(chatId : Principal) : async () {
    activeChats.remove(chatId);
  };

  public query ({ caller }) func getNextChatMatch() : async ?Principal {
    if (chatQueue.isEmpty()) {
      Runtime.trap("Queue is empty");
    };
    switch (chatQueue.first()) {
      case (?entry) { ?entry.user };
      case (null) { null };
    };
  };

  public query ({ caller }) func getAllMemes() : async [Meme] {
    memes.values().toArray();
  };

  public query ({ caller }) func getMemeLikes() : async [(Text, Nat)] {
    likes.toArray().sort(func(like1, like2) { Nat.compare(like1.1, like2.1) });
  };
};
