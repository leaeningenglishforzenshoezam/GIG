// Word, classroom meaning, topic, spoken clue, related words, follow-up, alternatives.
const accounting = `bookkeeping|簿記|records|You record daily sales and payments in books.|journal, ledger, rules|In this subject, you learn debits and credits.|borrowing,book value
accounting|会計|records|You use business records to prepare financial reports.|numbers, reports, decisions|This field includes both financial and management reporting.|account number,account balance
assets|資産|position|Think of things a shop owns or controls.|cash, stock, land|They go on the left of a two-sided balance sheet.|assumptions,assessments
liabilities|負債|position|These are things a business owes to others.|debts, banks, suppliers|A bank loan and an unpaid bill are examples.|licenses,liquid assets
equity|純資産|position|What is left for the owners after paying all debts?|owners, shares, value|Take all the assets and subtract all the liabilities.|equipment,equal pay
revenues|収益|results|A company earns these from sales, services and interest.|sales, fees, earnings|Subtract expenses from these to find profit.|refunds,rent payments
expenses|費用|results|These are the costs of running a business.|rent, wages, electricity|Subtract them from revenues to find profit.|exports,exchange rates
debit|借方|records|Look at the left side of a T-account.|left, entry, column|When cash goes up, record it on this side.|debt,deposit
credit|貸方|records|Look at the right side of a T-account.|right, entry, column|When cash goes down, record it on this side.|creditor,cross rate
journal|仕訳帳|books|We write down each transaction in date order here.|dates, entries, amounts|We use this book before the general ledger.|job interview,joint venture
general ledger|総勘定元帳|books|This book groups transactions by account.|cash, sales, balances|Find the cash account here to see every change.|general manager,general meeting
trial balance|試算表|report|Use this list to check your two totals.|check, add, accounts|Total debits and total credits should match.|trade balance,trade discount
balance sheet|貸借対照表|report|It shows what a company owns and owes on one date.|assets, debts, equity|Think of a snapshot of the business on March 31.|bank statement,bank transfer
income statement|損益計算書|report|It shows how much the business earned and spent.|sales, costs, profit|Read it to see if the shop made a profit this year.|inventory list,interest rate
financial statements|財務諸表|report|These reports show how a company is doing.|investors, results, reports|A balance sheet and an income statement are two examples.|fixed assets,finance costs
cash|現金|asset|You can hold this money in your hand.|wallet, coins, bills|A customer pays with a 500-yen coin.|capital,card payment
accounts receivable|売掛金|asset|We sold goods. The customer will pay us later.|sale, customer, collect|We record an asset until the customer pays.|accounts payable,account number
accounts payable|買掛金|debt|We bought goods. We will pay the supplier later.|purchase, supplier, bill|We record a liability until we pay the supplier.|accounts receivable,account number
receipt|領収書・レシート|document|The cashier gives you this paper after you pay.|paper, date, amount|It proves that you paid for your goods.|refund,rent
invoice|請求書|document|A seller sends this to ask for payment.|seller, amount, deadline|It tells the buyer how much to pay and by when.|inventory,income statement
inventory|棚卸資産・在庫|asset|Think of goods still waiting to be sold.|stock, shelf, count|We bought ten bags and sold six. Four are left.|invoice,interest
equipment|備品・設備|asset|We use these tools to run our shop.|computer, printer, machines|We use the cash register. We do not sell it.|equity,equal pay
land|土地|asset|A business can build a store on it.|ground, site, space|We record it separately from the shop built on it.|labor,late fee
buildings|建物|asset|Think of the stores and offices a company owns.|walls, floors, roofs|A company can own these and the land under them.|budgets,business trips
bank account|銀行口座|bank|You open one to keep your money safe.|savings, number, card|Your employer can send your pay here.|bank loan,balance sheet
fixed assets|固定資産|asset|The business keeps these for a long time.|buildings, machines, years|A shop uses them for years instead of selling them.|financial statements,finance costs
loan|借入金（借りる側）|bank|You get money now and must pay it back.|bank, borrow, repay|You borrow 10,000 yen to buy a printer.|loss,location
capital|資本|position|The owner invests this to start a business.|owner, start, funds|An owner can also put in a computer.|cash flow,card payment
sales|売上高|results|How much did the shop sell today?|price, customers, goods|Ten drinks at 100 yen each make 1,000 yen in total.|salaries,savings
purchases|仕入|goods|The shop buys goods to sell again.|supplier, shop, resale|A bakery buys bottled juice to sell to customers.|purchase returns,purchase discounts
cost of goods sold|売上原価|goods|What did the shop pay for the items it sold?|buy, sell, cost|We sold three pens that cost us 60 yen each.|company name,corporate tax
gross profit|売上総利益|results|Start with sales and subtract the cost of the goods sold.|sales, cost, margin|We buy for 60 yen and sell for 100. Think of the 40-yen difference.|gross sales,growth rate
profit|利益|results|The shop earns more than it spends.|gain, money, business|We earned 900 yen and spent 600. Think of the difference.|price,printer
net income|当期純利益|results|This is the final profit for the year.|year, tax, earnings|We have already taken out every expense and tax.|net sales,net loss
net loss|当期純損失|results|The shop spent more than it earned this year.|negative, costs, year|We earned 800 yen but spent 900.|net income,net sales
rent|支払家賃|expense|We pay to use a shop we do not own.|month, space, owner|We pay the building owner every month.|refund,receipt
salaries|給料|expense|These are regular payments to people who work here.|staff, pay, month|Our shop pays its workers on the 25th.|sales,savings
interest expense|支払利息|expense|We borrow money and pay extra to the bank.|loan, bank, cost|Borrow 1,000 yen. Pay back 1,050. Think of the extra 50.|interest income,inventory
interest income|受取利息|results|We lend money and earn a little extra.|bank, savings, earn|The bank adds 50 yen to our savings.|interest expense,invoice
depreciation|減価償却|records|We spread the cost of a machine over several years.|machine, cost, years|A printer lasts five years. We record part of its cost each year.|deposit,debt
deposit|預け入れ・入金|bank|You put money into your bank account.|bank, cash, ATM|The ATM takes your cash. Your balance goes up.|debt,debit
withdrawal|引き出し・出金|bank|You take money out of your bank account.|cash, ATM, card|The ATM gives you cash. Your balance goes down.|wire transfer,wire fee
discount|値引き・割引|goods|A shop lets you pay less than the usual price.|sale, coupon, price|A 500-yen shirt now costs 400 yen.|dividend,difference
refund|返金|goods|The store gives your money back.|return, money, customer|You return a broken clock and get 800 yen back.|receipt,rent
dividends|配当金|position|A company shares some of its profits with its owners.|shares, investors, money|You own ten shares and get five yen for each one.|discounts,direct costs
cash flow|現金の流れ|results|Money comes into the shop and goes out again.|money, in, out|A credit sale brings in money only when paid.|capital,card fee
transaction|取引|records|A business event changes what we own or owe.|buy, sell, record|Buying a printer for the shop is one example.|trial balance,travel costs
journal entry|仕訳|records|We record both sides of one transaction.|date, accounts, amounts|We write the same total on the debit and credit sides.|job interview,joint venture
posting|転記|records|We copy information from one book to another.|account, amount, transfer|We move each entry from the journal to the ledger.|postage,policy
balance|残高|bank|How much money is left in your account?|bank, ATM, amount|You had 500 yen. You spent 200. What remains?|bank loan,bank fee`.split('\n').map(row=>{
 const [w,j,area,h,related,subject,alternatives]=row.split('|')
 return {w,j,area,h,related,subject,alternatives:alternatives.split(','),k:w.includes(' ')?'noun phrase':'noun'}
})
const accountTopics={
 records:"It's about keeping business records.",position:"It's about the company's finances.",
 results:"It's about how a business is doing.",books:"It's a book used in class.",
 report:"It's a business report.",asset:"It's something of value to the shop.",
 debt:"It's money we need to pay.",expense:"It's a cost of running a business.",
 document:"It's a document.",bank:"It's about banking.",goods:"It's about buying and selling."
}
