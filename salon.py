customers = {}
services = {"Haircut": 500, "Facial": 1500, "Hair Styling": 1000, "Makeup": 3000}
service_set = {"Haircut", "Facial", "Hair Styling", "Makeup"}
packages = [("Basic Glow", 2000), ("Party Look", 4000)]
appointments = []
feedback = []
visits = {}
points = {}
stock = {"Hair Color": 3, "Shampoo": 15, "Facial Cream": 0}
no_shows = {}
waiting = []
expenses = []
performance = {"Ayesha": 25, "Sana": 10, "Hira": 12}
workload={"Ayesha":6,"Sana":5,"Hira":4}
beauticians=("Ayesha","Sana","Hira")
attendance={"Ayesha":[],"Sana":[],"Hira":[]}
income = 0
special_discount_percent = 0
birthday_offers = {}
queue_number = 100


def save(file, data):
    f = open(file, "a")
    f.write(str(data) + "\n")
    f.close()

def registration_and_management():
    print("\n1. Registration and Profile Management")
    cid = input("Customer Name: ")
    name = cid
    phone = input("Phone Number: ")
    customers[cid] = {"name": name, "phone": phone}
    visits[cid] = []
    points[cid] = 0
    save("customers.txt", customers[cid])
    print("Customer registered successfully.")
def feedback_and_rating():
    print("\n9. Customer Feedback and Rating")
    cid = input("Customer Name: ")
    if cid in customers:
        rating = int(input("Enter rating (1-5): "))
        comment = input("Enter feedback: ")
        if 1 <= rating <= 5:
            feedback.append((cid, rating, comment))
            save("feedback.txt", feedback[-1])
            print("Feedback saved.")
        else:
            print("Invalid rating.")
    else:
        print("Customer not found.")
def visit_history():
    print("\n10. Customer Visit History")
    cid = input("Customer Name: ")
    if cid in visits:
        print("Visit History:", visits[cid])
        service = input("Enter completed service: ")
        visits[cid].append(service)
        save("visits.txt", (cid, service))
        print("Visit updated.")
    else:
        print("Customer not found.")
def loyalty_and_rewards():
    print("\n11. Customer Loyalty and Rewards")
    cid = input("Customer Name: ")
    if cid in customers:
        bill = int(input("Enter bill amount: "))
        earned = (bill // 500) * 10
        points[cid] += earned

        if points[cid] >= 100:
            level = "Gold Member"
        else:
            level = "Regular Member"

        print("Points earned:", earned)
        print("Total points:", points[cid])
        print("Membership:", level)

        redeem = input("Redeem 50 points for Rs.200? yes/no: ")
        if redeem == "yes" and points[cid] >= 50:
            points[cid] -= 50
            print("Rs.200 discount applied.")
        elif redeem == "yes":
            print("Not enough points.")

        save("loyalty.txt", (cid, points[cid], level))
    else:
        print("Customer not found.")
def service_recommendation():
    print("\n14. Service Recommendation")
    name = input("Customer Name: ")
    if name not in visits or visits[name]== []:
        print("No history found. Recommended Services: Haircut, Facial")
        return
    count = {}
    for services in visits[name]:
        if services in count:
            count[services] = count[services] + 1
        else:
            count[services] = 1
    highest = 0
    for services in count:
        if count[services] > highest:
            highest = count[services]
    print("Recommended Services:")
    for services in count:
        if count[services] == highest:
          print(services)


def customer_panel():
    while True:
        print("\n========== CUSTOMER PANEL ==========")
        print("1. Registration and Profile Management")
        print("2. Customer Feedback and Rating")
        print("3. Customer Visit History and Service Tracking")
        print("4. Customer Loyalty and Rewards System")
        print("5. Intelligent Service Recommendation System")
        print("0. Back")

        choice = input("Select Module: ")

        if choice == "1":
            registration_and_management()
        elif choice == "2":
            feedback_and_rating()
        elif choice == "3":
            visit_history()
        elif choice == "4":
            loyalty_and_rewards()
        elif choice == "5":
            service_recommendation()
        elif choice == "0":
            break
        else:
            print("Invalid choice.")

def service_and_price_management():
    print("\n2. Salon Service and Price Management")
    for name, price in services.items():
        print(name, "-", price, "Rs")

    name = input("New service name: ")
    price = int(input("Service price: "))
    services[name] = price
    service_set.add(name)
    save("services.txt", (name, price))
    print("Service added.")
def packages_and_combo_deals():
    print("\n3. Beauty Packages and Combo Deals")
    for package in packages:
        print(package[0], "-", package[1], "Rs")

    name = input("New package name: ")
    price = int(input("Package price: "))
    packages.append((name, price))
    save("packages.txt", (name, price))
    print("Package added.")
def discount_and_special_offer():
    global special_discount_percent
    print("\n4. Discount and Special Offers")
    amount = int(input("Original bill: "))
    percent = int(input("Discount percentage: "))
    special_discount_percent = percent
    discount = amount * percent / 100
    final = amount - discount
    print("Discount:", discount)
    print("Final Bill:", final)
    save("discounts.txt", (amount, percent, final))
def birthday_discount():
    print("\n5. Birthday Special Offers")
    cid = input("Customer Name: ")

    if cid in customers:
        birthday = input("Is today the birthday? yes/no: ")

        if birthday == "yes":
            birthday_offers[cid] = True
            bill = int(input("Enter bill amount: "))
            final = bill - (bill * 10 / 100)
            print("Birthday discount: 10%")
            print("Final Bill:", final)
        else:
            birthday_offers[cid] = False
            print("No birthday offer.")
    else:
        print("Customer not found.")
def inventory_and_stock():
    print("\n12. Inventory and Product Stock")
    print(stock)

    try:
        name = input("Product name: ")
        quantity = int(input("Quantity: "))
        action = input("Add or use?:")

        if action == "add":
            stock[name] = stock.get(name, 0) + quantity
        elif action == "use":
            if name in stock and stock[name] >= quantity:
                stock[name] -= quantity
            else:
                print("Insufficient stock.")

        for product, amount in stock.items():
            if amount < 5:
                print(product, "- Low Stock")
            else:
                print(product, "- Available")

        save("stock.txt", stock)

    except ValueError:
        print("Enter a valid quantity.")
def expense_and_profit_management():
    global income
    print("\n16. Expense and Profit Management")

    try:
        amount = int(input("Enter income amount: "))
        income += amount

        category = input("Expense category: ")
        cost = int(input("Expense amount: "))
        expenses.append((category, cost))

        total = 0
        highest = 0
        highest_name = ""

        for item in expenses:
            total += item[1]
            if item[1] > highest:
                highest = item[1]
                highest_name = item[0]

        profit = income - total
        print("Total Income:", income)
        print("Total Expenses:", total)
        print("Profit/Loss:", profit)
        print("Highest Expense:", highest_name, highest)

        save("expenses.txt", (category, cost, profit))

    except ValueError:
        print("Enter numbers only.")


def admin_panel():
    while True:
        print("\n========== ADMIN PANEL ==========")
        print("1. Salon Service and Price Management")
        print("2. Beauty Packages and Combo Deals")
        print("3. Discount and Special Offers")
        print("4. Birthday Special Offers")
        print("5. Inventory and Product Stock Management")
        print("6. Expense and Profit Management")
        print("0. Back")

        choice = input("Select Module: ")

        if choice == "1":
            service_and_price_management()
        elif choice == "2":
            packages_and_combo_deals()
        elif choice == "3":
            discount_and_special_offer()
        elif choice == "4":
            birthday_discount()
        elif choice == "5":
            inventory_and_stock()
        elif choice == "6":
            expense_and_profit_management()
        elif choice == "0":
            break
        else:
            print("Invalid choice.")
def appointment_booking_and_scheduling():
    print("6.Appointment Booking and Scheduling")
    cid=input("Enter costumer name:")
    if cid in customers:
        service=input("service name:")
        date=input("Appointment date:")
        time=input("Appointment time:")
        if service in services:
            record={"customer":cid,"service":service,"date":date,"time":time,"status":"booked"}
            appointments.append(record)
            visits[cid].append(service)
            save("appointments.txt",record)
            print("Appointment booked")
        else:
            print("service not available")
    else:
        print("costumer not found")
def appointment_cancellation():
    print("\n 13. Appointment cancellation and no-show")
    cid=input("enter costumer name:")
    found=False
    for appointment in appointments:
        if appointment["customer"]==cid and appointment["status"]=="booked":
            action=input("cancel or no-show?:")
            found=True
            if action=="cancel":
                reason=input("Cancellation reason:")
                appointment["status"]="cancelled"
                save("cancellation.txt",(cid,reason))
                print("Appointment cancelled")
            elif action=="no-show":
                appointment["status"]="no-show"
                print("Marked as no-show")
                break
    if not found:
        print("No booked appointment found")
    count=no_shows.get(cid,0)
    print("Missed appointments:",count)
    if count>=3:
        print("Frequent no-show costumer")
        save("no_show.txt",(cid,count))
def waiting_list_and_queue_management():
    global queue_number
    print("\n15. Waiting list and queue management")
    action=input("Add costumer or call next?add/next:")
    if action=="add":
        name=input("Costumer name:")
        service=input("Required service:")
        queue_number+=1
        waiting.append((queue_number,name,service))
        save("waiting.txt",waiting[-1])
        print("Queue Number:",queue_number)
    elif action=="next":
        if waiting:
            print("Now serving:",waiting.pop(0))
        else:
            print("Queue is empty")
    count=0
    for costumer in waiting:
        count+=1
        print("costumer waiting:",count)
def receptionist_panel():
    while True:
        print("====== RECEPTIONIST PANEL ======")
        print("1.Appointment booking and scheduling")
        print("2.Appointment cancellation and no-show")
        print("3.Waiting list and queue management")
        print("0.back")
        choice=input("select choice:")
        if choice=="1":
            appointment_booking_and_scheduling()
        elif choice=="2":
            appointment_cancellation()
        elif choice=="3":
            waiting_list_and_queue_management()
        elif choice=="0":
            break
        else:
            print("invalid choice")
def staff_performance_tracker():
    print("\n7. Staff Performance Tracker")
    for name in beauticians:
        name=input("enter beautician name:")
        if name in performance:
            performance[name]+=1
            print(name,"-Completed appointments:",performance[name])
            save("performance.txt",(name,performance[name]))
            print ("Performance updated")
        else:
            print("Beautician not found")
def workload_balance():
    print("\n17. Beauticians Availability and Workload")
    best=""
    for name in beauticians:
        if workload[name] >=6:
            print(name,"-Busy-Workload:",workload[name])
        else:
            print(name,"-Available-Workload:",workload[name])
            if best=="" or workload[name] < workload[best]:
                best=name
    if best=="":
        print("All beauticians are busy")
        return
    print("Suggested Beautician:",best)
    answer=input("Assign appointment?yes/no:")
    if answer=="yes":
        workload[best]=workload[best]+1
        save("workload.txt",(best,workload[name]))
        print("Appointment assigned")
    else:
        print("Appointment not assigned.Please wait for your preferred beautician")
def staff_incentive():
    global performance
    total_incentive=0
    for name in beauticians:
      if performance[name] >20:
        bonus=5000
        status="Gold performer"
      elif performance[name]>10:
        bonus=2000
        status="Silver performer"
      else:
        bonus=0
        status="Standard"
      total_incentive+=bonus
      save("incentive.txt",(status,performance[name]))
      print(f"{name} | Appointments:{performance[name]} | status: {status} | bonus: {bonus}Rs")
    print("-----------------------------------------")
    print("Total staff incentive:",total_incentive)
    return total_incentive
def staff_attendance():
    print("4.Staff Attendance")
    for name in beauticians:
        status=input("Enter attendance for" + name + "(P/A):")
        if status=="P":
            attendance[name]=attendance[name]+["P"]
        elif status=="A":
            attendance[name]=attendance[name]+["A"]
        else:
            print("Invalid Entry")
    print("-------Attendance Summary-------")
    for name in beauticians:
        total_days=0
        present_days=0
        for record in attendance[name]:
            total_days+=1
            if record=="P":
                present_days+=1
        print(name, "| Present:",present_days,"/",total_days)
        save("attendance.txt",(name,present_days,total_days))
def staff_panel():
    while True:
        print("\n======== STAFF PANEL ========")
        print("1. Beautician performance tracker")
        print("2. Beautician Availability and Workload")
        print("3. Staff incentive")
        print("4. Staff attendance")
        print("0. Back")
        choice=input("select choice:")
        if choice=="1":
            staff_performance_tracker()
        elif choice=="2":
            workload_balance()
        elif choice=="3":
            staff_incentive()
        elif choice=="4":
            staff_attendance()
        elif choice=="0":
            break
        else:
            print("invalid choice")

def billing_and_payment():
    global income
    print("\n Billing and Payment management")
    cid=input("customer name:")
    service=input("service name:")
    if cid in customers and service in services:
        amount=services[service]
        special_discount=amount*special_discount_percent/100
        birthday_discount=0
        if birthday_offers.get(cid,False):
            birthday_discount=amount*10/100
            total_discount=special_discount+birthday_discount
            final_bill=amount-total_discount
            payment=input("Payment method(cash/card):")
            income+=final_bill
            print("======= CUSTOMER BILL ======")
            print("Customer:",customers[cid]["name"])
            print("service:",service)
            print("Original bill:",amount,"Rs")
            print("special offer discount(10%):",special_discount,"Rs")
            print("Birthday discount(10%):",birthday_discount,"Rs")
            print("Total discount:",total_discount,"Rs")
            print("---------------------------")
            print("Final bill:",final_bill,"Rs")
            print("Payment method:",payment)
            print("Payment successful")
            save("bills.txt",(cid,service,amount,special_discount,birthday_discount,final_bill,payment))
    else:
        print("Costumer or service not found")
def billing_panel():
    while True:
        print("\n======= BILLING PANEL =======")
        print("1.Billing and payment manangement")
        print("0.Back")
        choice=input("select choice:")
        if choice=="1":
            billing_and_payment()
        elif choice=="0":
            break
        else:
            print("Invalid choice")



def main():
    while True:
        print("\n==== SALON MANAGEMENT SYSTEM ====")
        print("1.Customer Panel")
        print("2.Admin Panel")
        print("3.Receptionist Panel")
        print("4.Staff Panel")
        print("5.Billing Panel")
        print("0. Exit")
        choice=input("enter panel:")
        if choice=="1":
            customer_panel()
        elif choice=="2":
            admin_panel()
        elif choice=="3":
            receptionist_panel()
        elif choice=="4":
            staff_panel()
        elif choice=="5":
            billing_panel()
        elif choice=="0":
            print("Thankyou for using Salon management system")
            break
        else:
            print("invalid choice")

if __name__ == "__main__":
    main()

