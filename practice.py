# # def scores(groupList):
# #     scoresDict={}
# #     for group in groupList:
# #         name,level,score=group
# #         if type(score)!=int:
# #             print("Invalid Record Skipped")
# #             continue
# #         if name not in scoresDict:
# #             scoresDict[name]=score
# #         else:
# #             scoresDict[name]+=score
# #     return scoresDict 
# # data=eval(input())
# # print(scores(data))


# class ItemNotFoundError(Exception):
#         pass
# class OutOfStockError(Exception):
#         pass
# def shop(everythng):
#     try:
#         item=str(input())
#         quantity=int(input())
#         if item not in everythng:
#               raise ItemNotFoundError
#         if quantity<0 or quantity==0:
#               raise ValueError
#         if quantity>everythng[item]:
#               raise OutOfStockError 
        
#     except ValueError:
#           print("jo b likhna h..")
#     except OutOfStockError:
#           print ("jo b likhna...")
#     except ItemNotFoundError:
#           print("...")


# class WeakPasswordError(Exception):
#       pass
# try:
    
#     password=input()
#     if len(password)<8:
#           raise WeakPasswordError
#     if " " in password:
#           raise ValueError
#     has_digit=any(x.isdigit() for x in password)
#     if not has_digit:
#           raise ....
    

    
# messy_str=input()
# new_str=""
# for x in messy_str:
#       if x.isalpha() or x.isdigit():
#             new_str+=x
# new_str=new_str.lower()
# rev_str=new_str[::-1]
# if new_str==rev_str:
#       print("True")
# else:
#       print("False")

# s="hi me"
# listt=[]
# for x in s :
#       listt.append(x)
# print(listt)





      
          

      
        



















