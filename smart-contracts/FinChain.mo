// FinChain Smart Contract
// Written in Motoko for Internet Computer (IC)

import Array "mo:base/Array";
import HashMap "mo:base/HashMap";
import Hash "mo:base/Hash";
import Iter "mo:base/Iter";
import Nat "mo:base/Nat";
import Principal "mo:base/Principal";
import Text "mo:base/Text";
import Time "mo:base/Time";
import Result "mo:base/Result";

actor FinChain {
    // Type definitions
    public type AssetId = Text;
    public type Balance = Nat;
    public type TransactionId = Nat;
    public type Timestamp = Time.Time;
    
    public type Asset = {
        id: AssetId;
        symbol: Text;
        name: Text;
        totalSupply: Balance;
        decimals: Nat8;
    };
    
    public type Transaction = {
        id: TransactionId;
        from: Principal;
        to: Principal;
        amount: Balance;
        assetId: AssetId;
        timestamp: Timestamp;
        status: TransactionStatus;
    };
    
    public type TransactionStatus = {
        #Pending;
        #Confirmed;
        #Failed;
    };
    
    public type Wallet = {
        owner: Principal;
        balances: HashMap.HashMap<AssetId, Balance>;
        locked: HashMap.HashMap<AssetId, Balance>;
    };
    
    // State variables
    private transient var nextTransactionId: TransactionId = 0;
    private transient var assets: HashMap.HashMap<AssetId, Asset> = HashMap.HashMap(0, Text.equal, Text.hash);
    private transient var wallets: HashMap.HashMap<Principal, Wallet> = HashMap.HashMap(0, Principal.equal, Principal.hash);
    private transient var transactions: HashMap.HashMap<TransactionId, Transaction> = HashMap.HashMap(0, Nat.equal, func(n: Nat): Hash.Hash { Hash.hash(n) });
    
    // Initialize with default assets
    public func init() : async () {
        let ethAsset: Asset = {
            id = "ETH";
            symbol = "ETH";
            name = "Ethereum";
            totalSupply = 0;
            decimals = 18;
        };
        
        let usdtAsset: Asset = {
            id = "USDT";
            symbol = "USDT";
            name = "Tether";
            totalSupply = 0;
            decimals = 6;
        };
        
        assets.put("ETH", ethAsset);
        assets.put("USDT", usdtAsset);
    };
    
    // Get user's balance for a specific asset
    public shared query(msg) func getBalance(assetId: AssetId) : async Result.Result<Balance, Text> {
        let caller = msg.caller;
        switch (wallets.get(caller)) {
            case null {
                return #err("Wallet not found");
            };
            case (?wallet) {
                switch (wallet.balances.get(assetId)) {
                    case null { return #ok(0) };
                    case (?balance) { return #ok(balance) };
                };
            };
        };
    };
    
    // Get all balances for a user
    public shared query(msg) func getAllBalances() : async [(AssetId, Balance)] {
        let caller = msg.caller;
        switch (wallets.get(caller)) {
            case null { [] };
            case (?wallet) {
                Iter.toArray(wallet.balances.entries())
            };
        };
    };
    
    // Transfer assets between users
    public shared(msg) func transfer(
        to: Principal,
        amount: Balance,
        assetId: AssetId
    ) : async Result.Result<TransactionId, Text> {
        let from = msg.caller;
        
        // Validate asset exists
        switch (assets.get(assetId)) {
            case null {
                return #err("Asset not found");
            };
            case (?asset) {};
        };
        
        // Get or create sender wallet
        let senderWallet = switch (wallets.get(from)) {
            case null {
                let newWallet: Wallet = {
                    owner = from;
                    balances = HashMap.HashMap(0, Text.equal, Text.hash);
                    locked = HashMap.HashMap(0, Text.equal, Text.hash);
                };
                wallets.put(from, newWallet);
                newWallet;
            };
            case (?wallet) { wallet };
        };
        
        // Get or create receiver wallet
        let receiverWallet = switch (wallets.get(to)) {
            case null {
                let newWallet: Wallet = {
                    owner = to;
                    balances = HashMap.HashMap(0, Text.equal, Text.hash);
                    locked = HashMap.HashMap(0, Text.equal, Text.hash);
                };
                wallets.put(to, newWallet);
                newWallet;
            };
            case (?wallet) { wallet };
        };
        
        // Check balance
        let senderBalance = switch (senderWallet.balances.get(assetId)) {
            case null { 0 };
            case (?balance) { balance };
        };
        
        if (senderBalance < amount) {
            return #err("Insufficient balance");
        };
        
        // Update balances
        let newSenderBalance = senderBalance - amount;
        senderWallet.balances.put(assetId, newSenderBalance);
        
        let receiverBalance = switch (receiverWallet.balances.get(assetId)) {
            case null { 0 };
            case (?balance) { balance };
        };
        receiverWallet.balances.put(assetId, receiverBalance + amount);
        
        // Create transaction
        let txId = nextTransactionId;
        nextTransactionId += 1;
        
        let transaction: Transaction = {
            id = txId;
            from = from;
            to = to;
            amount = amount;
            assetId = assetId;
            timestamp = Time.now();
            status = #Confirmed;
        };
        
        transactions.put(txId, transaction);
        
        // Update wallets
        wallets.put(from, senderWallet);
        wallets.put(to, receiverWallet);
        
        return #ok(txId);
    };
    
    // Get transaction by ID
    public query func getTransaction(txId: TransactionId) : async ?Transaction {
        transactions.get(txId);
    };
    
    // Get user's transaction history
    public shared query(msg) func getTransactionHistory(limit: Nat) : async [Transaction] {
        let caller = msg.caller;
        var userTransactions: [Transaction] = [];
        
        for ((id, tx) in transactions.entries()) {
            if (tx.from == caller or tx.to == caller) {
                userTransactions := Array.append(userTransactions, [tx]);
            };
        };
        
        // Sort by timestamp (most recent first) and limit
        let sorted = Array.sort(userTransactions, func(a: Transaction, b: Transaction): {#less; #equal; #greater} {
            if (a.timestamp > b.timestamp) { #less }
            else if (a.timestamp < b.timestamp) { #greater }
            else { #equal }
        });
        
        Array.tabulate(
            Nat.min(limit, Array.size(sorted)),
            func(i: Nat): Transaction { sorted[i] }
        );
    };
    
    // Deposit assets (for testing/demo purposes)
    public shared(msg) func deposit(amount: Balance, assetId: AssetId) : async Result.Result<(), Text> {
        let caller = msg.caller;
        
        // Validate asset
        switch (assets.get(assetId)) {
            case null {
                return #err("Asset not found");
            };
            case (?asset) {};
        };
        
        // Get or create wallet
        let wallet = switch (wallets.get(caller)) {
            case null {
                let newWallet: Wallet = {
                    owner = caller;
                    balances = HashMap.HashMap(0, Text.equal, Text.hash);
                    locked = HashMap.HashMap(0, Text.equal, Text.hash);
                };
                wallets.put(caller, newWallet);
                newWallet;
            };
            case (?wallet) { wallet };
        };
        
        // Add balance
        let currentBalance = switch (wallet.balances.get(assetId)) {
            case null { 0 };
            case (?balance) { balance };
        };
        wallet.balances.put(assetId, currentBalance + amount);
        wallets.put(caller, wallet);
        
        return #ok(());
    };
    
    // Get all available assets
    public query func getAssets() : async [Asset] {
        Iter.toArray(assets.vals());
    };
};
