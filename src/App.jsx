import { useState, useEffect, useRef } from "react";

// ═══════════════════════════════════════════════════════
// DATA
// ═══════════════════════════════════════════════════════
const ALL_QUESTIONS = [
  { section:"DSA", category:"Arrays & Strings", emoji:"📊", color:"#00D4AA", items:[
    { title:"Find Duplicate in Array", difficulty:"Easy", usecase:"Log deduplication, pipeline data cleaning",
      code:`def find_duplicate(arr):
    seen = {}
    for num in arr:
        if num in seen: return num
        seen[num] = True
    return -1
arr = [1, 3, 4, 2, 2]
print(find_duplicate(arr))  # 2` },
    { title:"Max Subarray Sum (Kadane's)", difficulty:"Medium", usecase:"Time-series anomaly detection",
      code:`def max_subarray_sum(arr):
    max_sum = curr = arr[0]
    for i in range(1, len(arr)):
        curr = arr[i] if curr + arr[i] < arr[i] else curr + arr[i]
        if curr > max_sum: max_sum = curr
    return max_sum
print(max_subarray_sum([-2,1,-3,4,-1,2,1,-5,4]))  # 6` },
    { title:"Two Sum", difficulty:"Easy", usecase:"Join condition matching, key lookup",
      code:`def two_sum(arr, target):
    table = {}
    for i in range(len(arr)):
        comp = target - arr[i]
        if comp in table: return [table[comp], i]
        table[arr[i]] = i
    return []
print(two_sum([2,7,11,15], 9))  # [0,1]` },
    { title:"Product of Array Except Self", difficulty:"Medium", usecase:"Feature engineering, normalisation",
      code:`def product_except_self(arr):
    n = len(arr); result = [1]*n; left = 1
    for i in range(n): result[i] = left; left *= arr[i]
    right = 1
    for i in range(n-1,-1,-1): result[i] *= right; right *= arr[i]
    return result
print(product_except_self([1,2,3,4]))  # [24,12,8,6]` },
    { title:"Trapping Rain Water", difficulty:"Hard", usecase:"Capacity planning, resource buffering",
      code:`def trap(height):
    l,r = 0, len(height)-1
    lmax=rmax=water=0
    while l < r:
        if height[l] < height[r]:
            lmax = max(lmax, height[l]); water += lmax-height[l]; l+=1
        else:
            rmax = max(rmax, height[r]); water += rmax-height[r]; r-=1
    return water
print(trap([0,1,0,2,1,0,1,3,2,1,2,1]))  # 6` },
    { title:"Longest Subarray with K Sum", difficulty:"Medium", usecase:"Windowed aggregations streaming",
      code:`def longest_k_sum(arr, k):
    prefix = {0:-1}; curr=max_len=0
    for i in range(len(arr)):
        curr += arr[i]
        if (curr-k) in prefix: max_len = max(max_len, i-prefix[curr-k])
        if curr not in prefix: prefix[curr] = i
    return max_len
print(longest_k_sum([1,2,3,1,1,1,1],3))  # 3` },
    { title:"3Sum", difficulty:"Medium", usecase:"Multi-key join condition analysis",
      code:`def three_sum(arr):
    a=sorted(arr); res=[]
    for i in range(len(a)-2):
        if i>0 and a[i]==a[i-1]: continue
        l,r=i+1,len(a)-1
        while l<r:
            s=a[i]+a[l]+a[r]
            if s==0: res.append([a[i],a[l],a[r]]); l+=1; r-=1
            elif s<0: l+=1
            else: r-=1
    return res
print(three_sum([-1,0,1,2,-1,-4]))` },
    { title:"Find Missing Number", difficulty:"Easy", usecase:"Data completeness checks",
      code:`def find_missing(arr, n):
    return n*(n+1)//2 - sum(arr)
print(find_missing([3,0,1], 3))  # 2` },
  ]},
  { section:"DSA", category:"Sorting & Searching", emoji:"🔍", color:"#FF6B6B", items:[
    { title:"Quick Sort", difficulty:"Medium", usecase:"In-memory sorting of data chunks",
      code:`def quick_sort(arr):
    if len(arr)<=1: return arr
    pivot=arr[len(arr)//2]
    return quick_sort([x for x in arr if x<pivot])+[x for x in arr if x==pivot]+quick_sort([x for x in arr if x>pivot])
print(quick_sort([3,6,8,10,1,2,1]))` },
    { title:"Merge Sort", difficulty:"Medium", usecase:"External sort for large datasets",
      code:`def merge_sort(arr):
    if len(arr)<=1: return arr
    mid=len(arr)//2
    L=merge_sort(arr[:mid]); R=merge_sort(arr[mid:])
    res=[]; i=j=0
    while i<len(L) and j<len(R):
        if L[i]<=R[j]: res.append(L[i]); i+=1
        else: res.append(R[j]); j+=1
    return res+L[i:]+R[j:]
print(merge_sort([38,27,43,3,9,82,10]))` },
    { title:"Heap Sort", difficulty:"Hard", usecase:"Priority queue in Spark executors",
      code:`def heapify(arr,n,i):
    s=i; l=2*i+1; r=2*i+2
    if l<n and arr[l]>arr[s]: s=l
    if r<n and arr[r]>arr[s]: s=r
    if s!=i: arr[i],arr[s]=arr[s],arr[i]; heapify(arr,n,s)
def heap_sort(arr):
    n=len(arr)
    for i in range(n//2-1,-1,-1): heapify(arr,n,i)
    for i in range(n-1,0,-1): arr[0],arr[i]=arr[i],arr[0]; heapify(arr,i,0)
    return arr
print(heap_sort([12,11,13,5,6,7]))` },
    { title:"Binary Search", difficulty:"Easy", usecase:"Index lookups, partitioned data range search",
      code:`def binary_search(arr, target):
    lo,hi=0,len(arr)-1
    while lo<=hi:
        mid=(lo+hi)//2
        if arr[mid]==target: return mid
        elif arr[mid]<target: lo=mid+1
        else: hi=mid-1
    return -1
print(binary_search([1,3,5,7,9,11],7))  # 3` },
    { title:"Search in Rotated Array", difficulty:"Medium", usecase:"Rotated time-series partition lookup",
      code:`def search_rotated(arr, target):
    lo,hi=0,len(arr)-1
    while lo<=hi:
        mid=(lo+hi)//2
        if arr[mid]==target: return mid
        if arr[lo]<=arr[mid]:
            if arr[lo]<=target<arr[mid]: hi=mid-1
            else: lo=mid+1
        else:
            if arr[mid]<target<=arr[hi]: lo=mid+1
            else: hi=mid-1
    return -1
print(search_rotated([4,5,6,7,0,1,2],0))  # 4` },
    { title:"Find Kth Largest (QuickSelect)", difficulty:"Medium", usecase:"Top-N analytics, percentile calculations",
      code:`def partition(arr,lo,hi):
    pivot=arr[hi]; i=lo-1
    for j in range(lo,hi):
        if arr[j]>=pivot: i+=1; arr[i],arr[j]=arr[j],arr[i]
    arr[i+1],arr[hi]=arr[hi],arr[i+1]; return i+1
def kth_largest(arr,k):
    lo,hi=0,len(arr)-1
    while True:
        idx=partition(arr,lo,hi)
        if idx==k-1: return arr[idx]
        elif idx<k-1: lo=idx+1
        else: hi=idx-1
print(kth_largest([3,2,1,5,6,4],2))  # 5` },
  ]},
  { section:"DSA", category:"Hashing & HashMap", emoji:"🗂️", color:"#FFD93D", items:[
    { title:"Group Anagrams", difficulty:"Medium", usecase:"Schema normalization, data deduplication",
      code:`def group_anagrams(words):
    groups={}
    for word in words:
        key=''.join(sorted(word))
        if key not in groups: groups[key]=[]
        groups[key].append(word)
    return list(groups.values())
print(group_anagrams(["eat","tea","tan","ate","nat","bat"]))` },
    { title:"Longest Consecutive Sequence", difficulty:"Hard", usecase:"Time-series gap detection",
      code:`def longest_consecutive(nums):
    s=set(nums); best=0
    for n in s:
        if n-1 not in s:
            length=1
            while n+length in s: length+=1
            best=max(best,length)
    return best
print(longest_consecutive([100,4,200,1,3,2]))  # 4` },
    { title:"Top K Frequent Elements", difficulty:"Medium", usecase:"Popular event analytics, trending items",
      code:`def top_k_frequent(arr, k):
    freq={}
    for x in arr: freq[x]=freq.get(x,0)+1
    buckets=[[] for _ in range(len(arr)+1)]
    for num,cnt in freq.items(): buckets[cnt].append(num)
    result=[]
    for i in range(len(buckets)-1,-1,-1):
        for num in buckets[i]:
            result.append(num)
            if len(result)==k: return result
    return result
print(top_k_frequent([1,1,1,2,2,3],2))  # [1,2]` },
    { title:"Subarray Sum Equals K", difficulty:"Medium", usecase:"Windowed aggregations in streaming pipelines",
      code:`def subarray_sum_k(arr, k):
    count=0; prefix={0:1}; curr=0
    for num in arr:
        curr+=num
        count+=prefix.get(curr-k,0)
        prefix[curr]=prefix.get(curr,0)+1
    return count
print(subarray_sum_k([1,1,1],2))  # 2` },
    { title:"Word Frequency Count", difficulty:"Easy", usecase:"Log analysis, NLP preprocessing",
      code:`def word_frequency(text):
    freq={}; word=""
    for ch in text+" ":
        if ch in (' ','\n','\t'):
            if word: w=word.lower(); freq[w]=freq.get(w,0)+1; word=""
        else: word+=ch
    return freq
print(word_frequency("data pipeline data lake data warehouse"))` },
  ]},
  { section:"DSA", category:"Linked Lists", emoji:"🔗", color:"#C77DFF", items:[
    { title:"Reverse a Linked List", difficulty:"Easy", usecase:"Undo operations, reversing data streams",
      code:`class Node:
    def __init__(self,v): self.val=v; self.next=None
def reverse_list(head):
    prev=None; curr=head
    while curr: nxt=curr.next; curr.next=prev; prev=curr; curr=nxt
    return prev
# 1->2->3  becomes  3->2->1` },
    { title:"Detect Cycle (Floyd's)", difficulty:"Medium", usecase:"Circular dependency in DAGs",
      code:`class Node:
    def __init__(self,v): self.val=v; self.next=None
def has_cycle(head):
    slow=fast=head
    while fast and fast.next:
        slow=slow.next; fast=fast.next.next
        if slow is fast: return True
    return False` },
    { title:"LRU Cache", difficulty:"Hard", usecase:"Query result caching in data pipelines",
      code:`class Node:
    def __init__(self,k=0,v=0): self.key=k; self.val=v; self.prev=self.next=None
class LRUCache:
    def __init__(self,cap):
        self.cap=cap; self.cache={}
        self.h=Node(); self.t=Node(); self.h.next=self.t; self.t.prev=self.h
    def _rm(self,n): n.prev.next=n.next; n.next.prev=n.prev
    def _add(self,n): n.prev=self.t.prev; n.next=self.t; self.t.prev.next=n; self.t.prev=n
    def get(self,k):
        if k in self.cache: self._rm(self.cache[k]); self._add(self.cache[k]); return self.cache[k].val
        return -1
    def put(self,k,v):
        if k in self.cache: self._rm(self.cache[k])
        self.cache[k]=Node(k,v); self._add(self.cache[k])
        if len(self.cache)>self.cap: lru=self.h.next; self._rm(lru); del self.cache[lru.key]` },
    { title:"Merge K Sorted Linked Lists", difficulty:"Hard", usecase:"Merging sorted output from multiple workers",
      code:`class Node:
    def __init__(self,v): self.val=v; self.next=None
def merge_two(l1,l2):
    d=Node(0); c=d
    while l1 and l2:
        if l1.val<=l2.val: c.next=l1; l1=l1.next
        else: c.next=l2; l2=l2.next
        c=c.next
    c.next=l1 if l1 else l2
    return d.next
def merge_k(lists):
    while len(lists)>1:
        m=[]
        for i in range(0,len(lists),2):
            l2=lists[i+1] if i+1<len(lists) else None
            m.append(merge_two(lists[i],l2))
        lists=m
    return lists[0] if lists else None` },
  ]},
  { section:"DSA", category:"Stack & Queue", emoji:"📚", color:"#4ECDC4", items:[
    { title:"Valid Parentheses", difficulty:"Easy", usecase:"SQL/JSON/config query validation",
      code:`def is_valid(s):
    stack=[]; m={')':'(','}':'{',']':'['}
    for ch in s:
        if ch in '({[': stack.append(ch)
        elif not stack or stack[-1]!=m[ch]: return False
        else: stack.pop()
    return not stack
print(is_valid("({[]})"))  # True` },
    { title:"Min Stack", difficulty:"Medium", usecase:"Real-time metric tracking with rollback",
      code:`class MinStack:
    def __init__(self): self.s=[]; self.m=[]
    def push(self,v): self.s.append(v); self.m.append(v if not self.m else min(v,self.m[-1]))
    def pop(self): self.s.pop(); self.m.pop()
    def top(self): return self.s[-1]
    def get_min(self): return self.m[-1]
ms=MinStack(); ms.push(-2); ms.push(0); ms.push(-3)
print(ms.get_min())  # -3` },
    { title:"Sliding Window Maximum", difficulty:"Hard", usecase:"Rolling window aggregations in streaming",
      code:`def sliding_max(arr, k):
    res=[]; deq=[]
    for i in range(len(arr)):
        while deq and deq[0]<i-k+1: deq.pop(0)
        while deq and arr[deq[-1]]<arr[i]: deq.pop()
        deq.append(i)
        if i>=k-1: res.append(arr[deq[0]])
    return res
print(sliding_max([1,3,-1,-3,5,3,6,7],3))  # [3,3,5,5,6,7]` },
    { title:"Largest Rectangle in Histogram", difficulty:"Hard", usecase:"Max throughput window in capacity planning",
      code:`def largest_rect(h):
    stack=[]; max_a=0; h=h+[0]
    for i in range(len(h)):
        while stack and h[i]<h[stack[-1]]:
            ht=h[stack.pop()]
            w=i if not stack else i-stack[-1]-1
            max_a=max(max_a,ht*w)
        stack.append(i)
    return max_a
print(largest_rect([2,1,5,6,2,3]))  # 10` },
  ]},
  { section:"DSA", category:"Trees & Graphs", emoji:"🌳", color:"#F77F00", items:[
    { title:"BFS Level Order Traversal", difficulty:"Medium", usecase:"DAG traversal, dependency resolution",
      code:`def bfs(graph, start):
    visited={start:True}; queue=[start]; order=[]
    while queue:
        node=queue.pop(0); order.append(node)
        for nb in graph.get(node,[]):
            if nb not in visited: visited[nb]=True; queue.append(nb)
    return order
print(bfs({0:[1,2],1:[3],2:[4],3:[],4:[]},0))` },
    { title:"Topological Sort (Kahn's)", difficulty:"Hard", usecase:"Airflow DAG task ordering",
      code:`def topo_sort(n, edges):
    g={i:[] for i in range(n)}; ind={i:0 for i in range(n)}
    for u,v in edges: g[u].append(v); ind[v]+=1
    q=[i for i in range(n) if ind[i]==0]; res=[]
    while q:
        node=q.pop(0); res.append(node)
        for nb in g[node]:
            ind[nb]-=1
            if ind[nb]==0: q.append(nb)
    return res if len(res)==n else []
print(topo_sort(4,[(0,1),(0,2),(1,3),(2,3)]))` },
    { title:"Number of Islands (DFS)", difficulty:"Medium", usecase:"Cluster detection, connected component analysis",
      code:`def num_islands(grid):
    rows,cols=len(grid),len(grid[0]); count=0
    def dfs(r,c):
        if r<0 or r>=rows or c<0 or c>=cols or grid[r][c]!='1': return
        grid[r][c]='#'; dfs(r+1,c); dfs(r-1,c); dfs(r,c+1); dfs(r,c-1)
    for r in range(rows):
        for c in range(cols):
            if grid[r][c]=='1': dfs(r,c); count+=1
    return count
print(num_islands([["1","1","0"],["0","1","0"],["0","0","1"]]))  # 2` },
    { title:"Dijkstra's Shortest Path", difficulty:"Hard", usecase:"Network latency, cost-based query plans",
      code:`def dijkstra(graph, src, n):
    dist={i:float('inf') for i in range(n)}; dist[src]=0; vis={}
    for _ in range(n):
        u=min((d for d in range(n) if d not in vis),key=lambda x:dist[x],default=-1)
        if u==-1 or dist[u]==float('inf'): break
        vis[u]=True
        for v,w in graph.get(u,[]):
            if dist[u]+w<dist[v]: dist[v]=dist[u]+w
    return dist
print(dijkstra({0:[(1,4),(2,1)],1:[(3,1)],2:[(1,2),(3,5)],3:[]},0,4))` },
    { title:"DFS Cycle Detection", difficulty:"Hard", usecase:"Circular dependency in pipeline DAGs",
      code:`def has_cycle(graph, n):
    color={i:0 for i in range(n)}
    def dfs(node):
        color[node]=1
        for nb in graph.get(node,[]):
            if color[nb]==1: return True
            if color[nb]==0 and dfs(nb): return True
        color[node]=2; return False
    return any(color[i]==0 and dfs(i) for i in range(n))
print(has_cycle({0:[1],1:[2],2:[0]},3))  # True` },
  ]},
  { section:"DSA", category:"Dynamic Programming", emoji:"⚡", color:"#06D6A0", items:[
    { title:"Longest Common Subsequence", difficulty:"Hard", usecase:"Schema diff, data migration comparison",
      code:`def lcs(s1,s2):
    m,n=len(s1),len(s2)
    dp=[[0]*(n+1) for _ in range(m+1)]
    for i in range(1,m+1):
        for j in range(1,n+1):
            dp[i][j]=dp[i-1][j-1]+1 if s1[i-1]==s2[j-1] else max(dp[i-1][j],dp[i][j-1])
    return dp[m][n]
print(lcs("ABCBDAB","BDCAB"))  # 4` },
    { title:"0/1 Knapsack", difficulty:"Hard", usecase:"Resource allocation, batch job scheduling",
      code:`def knapsack(weights,values,W):
    n=len(weights); dp=[[0]*(W+1) for _ in range(n+1)]
    for i in range(1,n+1):
        for w in range(W+1):
            dp[i][w]=dp[i-1][w]
            if weights[i-1]<=w: dp[i][w]=max(dp[i][w],values[i-1]+dp[i-1][w-weights[i-1]])
    return dp[n][W]
print(knapsack([1,3,4,5],[1,4,5,7],7))  # 9` },
    { title:"Coin Change (Min Coins)", difficulty:"Medium", usecase:"Optimal batch size, cost minimization",
      code:`def coin_change(coins, amount):
    dp=[amount+1]*(amount+1); dp[0]=0
    for i in range(1,amount+1):
        for c in coins:
            if c<=i: dp[i]=min(dp[i],dp[i-c]+1)
    return dp[amount] if dp[amount]<=amount else -1
print(coin_change([1,5,6,9],11))  # 2` },
    { title:"Longest Increasing Subsequence", difficulty:"Medium", usecase:"Trend analysis, version ordering",
      code:`def lis(arr):
    if not arr: return 0
    dp=[1]*len(arr)
    for i in range(1,len(arr)):
        for j in range(i):
            if arr[j]<arr[i]: dp[i]=max(dp[i],dp[j]+1)
    return max(dp)
print(lis([10,9,2,5,3,7,101,18]))  # 4` },
    { title:"Edit Distance", difficulty:"Hard", usecase:"Fuzzy matching, data quality deduplication",
      code:`def edit_dist(s1,s2):
    m,n=len(s1),len(s2)
    dp=[[0]*(n+1) for _ in range(m+1)]
    for i in range(m+1): dp[i][0]=i
    for j in range(n+1): dp[0][j]=j
    for i in range(1,m+1):
        for j in range(1,n+1):
            dp[i][j]=dp[i-1][j-1] if s1[i-1]==s2[j-1] else 1+min(dp[i-1][j],dp[i][j-1],dp[i-1][j-1])
    return dp[m][n]
print(edit_dist("horse","ros"))  # 3` },
    { title:"Word Break Problem", difficulty:"Medium", usecase:"Query parsing, NLP tokenization",
      code:`def word_break(s, words):
    ws=set(words); n=len(s); dp=[False]*(n+1); dp[0]=True
    for i in range(1,n+1):
        for j in range(i):
            if dp[j] and s[j:i] in ws: dp[i]=True; break
    return dp[n]
print(word_break("leetcode",["leet","code"]))  # True` },
  ]},
  { section:"DSA", category:"Strings", emoji:"📝", color:"#EF476F", items:[
    { title:"Longest Palindromic Substring", difficulty:"Medium", usecase:"String matching in data quality",
      code:`def longest_palindrome(s):
    start=end=0
    for i in range(len(s)):
        for l,r in [(i,i),(i,i+1)]:
            while l>=0 and r<len(s) and s[l]==s[r]:
                if r-l>end-start: start,end=l,r
                l-=1; r+=1
    return s[start:end+1]
print(longest_palindrome("babad"))  # "bab"` },
    { title:"Minimum Window Substring", difficulty:"Hard", usecase:"Pattern matching in log files",
      code:`def min_window(s,t):
    need={}
    for c in t: need[c]=need.get(c,0)+1
    have={}; formed=0; req=len(need); l=0; res=""
    for r in range(len(s)):
        c=s[r]; have[c]=have.get(c,0)+1
        if c in need and have[c]==need[c]: formed+=1
        while formed==req:
            w=s[l:r+1]
            if not res or len(w)<len(res): res=w
            have[s[l]]-=1
            if s[l] in need and have[s[l]]<need[s[l]]: formed-=1
            l+=1
    return res
print(min_window("ADOBECODEBANC","ABC"))  # BANC` },
    { title:"KMP String Search", difficulty:"Hard", usecase:"Log pattern search, regex alternatives",
      code:`def build_lps(p):
    lps=[0]*len(p); length=0; i=1
    while i<len(p):
        if p[i]==p[length]: length+=1; lps[i]=length; i+=1
        elif length!=0: length=lps[length-1]
        else: i+=1
    return lps
def kmp(text,pat):
    lps=build_lps(pat); i=j=0; pos=[]
    while i<len(text):
        if text[i]==pat[j]: i+=1; j+=1
        if j==len(pat): pos.append(i-j); j=lps[j-1]
        elif i<len(text) and text[i]!=pat[j]:
            if j!=0: j=lps[j-1]
            else: i+=1
    return pos
print(kmp("AABAACAADAABAABA","AABA"))` },
    { title:"Anagram Check", difficulty:"Easy", usecase:"Column name matching, schema compatibility",
      code:`def is_anagram(s,t):
    if len(s)!=len(t): return False
    count={}
    for c in s: count[c]=count.get(c,0)+1
    for c in t:
        if count.get(c,0)==0: return False
        count[c]-=1
    return True
print(is_anagram("anagram","nagaram"))  # True` },
  ]},
  { section:"DSA", category:"Heaps & Priority Queue", emoji:"🏔️", color:"#8338EC", items:[
    { title:"Implement Min-Heap", difficulty:"Medium", usecase:"Priority scheduling, top-K queries",
      code:`class MinHeap:
    def __init__(self): self.h=[]
    def push(self,v):
        self.h.append(v); i=len(self.h)-1
        while i>0 and self.h[i]<self.h[(i-1)//2]:
            p=(i-1)//2; self.h[i],self.h[p]=self.h[p],self.h[i]; i=p
    def pop(self):
        if not self.h: return None
        self.h[0]=self.h[-1]; self.h.pop(); i=0
        while True:
            s=i; l=2*i+1; r=2*i+2
            if l<len(self.h) and self.h[l]<self.h[s]: s=l
            if r<len(self.h) and self.h[r]<self.h[s]: s=r
            if s==i: break
            self.h[i],self.h[s]=self.h[s],self.h[i]; i=s
    def peek(self): return self.h[0] if self.h else None
mh=MinHeap()
for x in [5,3,8,1,9]: mh.push(x)
print(mh.pop())  # 1` },
  ]},
  // ── SQL ──
  { section:"SQL", category:"JOINs & Filtering", emoji:"🔗", color:"#3A86FF", items:[
    { title:"INNER, LEFT, FULL JOIN", difficulty:"Easy", usecase:"Fact-dimension joins in data warehouse",
      code:`-- INNER JOIN: only matching rows
SELECT e.name, d.dept_name
FROM employees e INNER JOIN departments d ON e.dept_id=d.id;

-- LEFT JOIN: all employees, NULL if no dept
SELECT e.name, d.dept_name
FROM employees e LEFT JOIN departments d ON e.dept_id=d.id;

-- FULL OUTER JOIN: all rows from both sides
SELECT e.name, d.dept_name
FROM employees e FULL OUTER JOIN departments d ON e.dept_id=d.id;

-- Self Join: employees and their managers
SELECT e.name AS emp, m.name AS manager
FROM employees e LEFT JOIN employees m ON e.manager_id=m.id;` },
    { title:"Second Highest Salary", difficulty:"Medium", usecase:"Ranking queries, top-N analytics",
      code:`-- Subquery approach
SELECT MAX(salary) AS second_highest FROM employees
WHERE salary < (SELECT MAX(salary) FROM employees);

-- DENSE_RANK (recommended)
SELECT salary FROM (
  SELECT salary, DENSE_RANK() OVER (ORDER BY salary DESC) AS dr
  FROM employees
) t WHERE dr=2;

-- LIMIT OFFSET (MySQL / PostgreSQL)
SELECT DISTINCT salary FROM employees
ORDER BY salary DESC LIMIT 1 OFFSET 1;` },
    { title:"Find Duplicates & Delete", difficulty:"Easy", usecase:"Data quality, deduplication in staging",
      code:`-- Find duplicates
SELECT email, COUNT(*) AS cnt FROM users
GROUP BY email HAVING COUNT(*)>1;

-- Delete keeping lowest id (PostgreSQL)
DELETE FROM users WHERE id NOT IN (
  SELECT MIN(id) FROM users GROUP BY email
);

-- Tag with ROW_NUMBER
SELECT *, ROW_NUMBER() OVER
  (PARTITION BY email ORDER BY id) AS rn
FROM users;  -- rn>1 are duplicates` },
    { title:"Anti-Join Patterns", difficulty:"Medium", usecase:"Orphan detection, churn analysis",
      code:`-- Customers who never ordered
SELECT c.* FROM customers c
LEFT JOIN orders o ON c.id=o.customer_id
WHERE o.customer_id IS NULL;

-- NOT EXISTS (usually fastest)
SELECT * FROM customers c WHERE NOT EXISTS (
  SELECT 1 FROM orders o WHERE o.customer_id=c.id
);

-- Employees without dept
SELECT name FROM employees
WHERE dept_id NOT IN (SELECT id FROM departments);` },
  ]},
  { section:"SQL", category:"Window Functions", emoji:"🪟", color:"#FF006E", items:[
    { title:"ROW_NUMBER, RANK, DENSE_RANK", difficulty:"Medium", usecase:"Top-N per group, leaderboards, ranking",
      code:`-- ROW_NUMBER: unique sequential numbers
SELECT name, dept, salary,
  ROW_NUMBER() OVER (PARTITION BY dept ORDER BY salary DESC) AS rn
FROM employees;

-- RANK: gaps on ties (1,2,2,4)
SELECT name, salary, RANK() OVER (ORDER BY salary DESC) AS rnk FROM employees;

-- DENSE_RANK: no gaps (1,2,2,3)
SELECT name, salary, DENSE_RANK() OVER (ORDER BY salary DESC) AS dr FROM employees;

-- Top 3 per department
SELECT * FROM (
  SELECT *, DENSE_RANK() OVER (PARTITION BY dept ORDER BY salary DESC) dr
  FROM employees
) t WHERE dr<=3;` },
    { title:"LAG & LEAD Functions", difficulty:"Medium", usecase:"MoM/YoY comparisons, trend detection",
      code:`-- LAG: previous row value
SELECT date, sales,
  LAG(sales,1,0) OVER (ORDER BY date) AS prev_sales,
  sales - LAG(sales,1,0) OVER (ORDER BY date) AS day_diff
FROM daily_sales;

-- LEAD: next row value
SELECT date, sales, LEAD(sales,1) OVER (ORDER BY date) AS next_sales
FROM daily_sales;

-- MoM growth %
SELECT month, revenue,
  ROUND((revenue - LAG(revenue) OVER (ORDER BY month))
    / LAG(revenue) OVER (ORDER BY month) * 100, 2) AS mom_pct
FROM monthly_revenue;` },
    { title:"Running Total & Moving Average", difficulty:"Medium", usecase:"KPI dashboards, time-series analytics",
      code:`-- Running total
SELECT date, sales,
  SUM(sales) OVER (ORDER BY date ROWS UNBOUNDED PRECEDING) AS running_total
FROM daily_sales;

-- 7-day moving average
SELECT date, revenue,
  AVG(revenue) OVER (ORDER BY date ROWS BETWEEN 6 PRECEDING AND CURRENT ROW) AS ma_7d
FROM daily_revenue;

-- Cumulative spend per user
SELECT user_id, event_date, amount,
  SUM(amount) OVER (PARTITION BY user_id ORDER BY event_date ROWS UNBOUNDED PRECEDING) AS cum_spend
FROM transactions;` },
    { title:"NTILE & Percentile", difficulty:"Medium", usecase:"Cohort analysis, SLA p99 metrics",
      code:`-- Split into quartiles
SELECT name, salary, NTILE(4) OVER (ORDER BY salary) AS quartile FROM employees;

-- PERCENT_RANK (0 to 1)
SELECT name, salary,
  ROUND(PERCENT_RANK() OVER (ORDER BY salary)*100,2) AS percentile
FROM employees;

-- CUME_DIST
SELECT name, salary, CUME_DIST() OVER (ORDER BY salary) AS cume_dist FROM employees;

-- Top 10% earners
SELECT * FROM (
  SELECT *, PERCENT_RANK() OVER (ORDER BY salary) AS pr FROM employees
) t WHERE pr>=0.9;` },
    { title:"FIRST_VALUE & LAST_VALUE", difficulty:"Medium", usecase:"First/last touch attribution",
      code:`-- First and last purchase per user
SELECT user_id, order_date, amount,
  FIRST_VALUE(amount) OVER (
    PARTITION BY user_id ORDER BY order_date
    ROWS UNBOUNDED PRECEDING
  ) AS first_purchase,
  LAST_VALUE(amount) OVER (
    PARTITION BY user_id ORDER BY order_date
    ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING
  ) AS last_purchase
FROM orders;` },
  ]},
  { section:"SQL", category:"Aggregations & CTEs", emoji:"📈", color:"#06D6A0", items:[
    { title:"GROUP BY, ROLLUP, CUBE", difficulty:"Medium", usecase:"OLAP cubes, multi-dimensional aggregation",
      code:`-- GROUP BY with HAVING
SELECT dept_id, AVG(salary) AS avg_sal, COUNT(*) AS cnt
FROM employees GROUP BY dept_id HAVING AVG(salary)>60000 ORDER BY avg_sal DESC;

-- ROLLUP: subtotals + grand total
SELECT dept, job_title, SUM(salary)
FROM employees GROUP BY ROLLUP(dept, job_title);

-- CUBE: all combinations
SELECT region, product, SUM(sales)
FROM sales_data GROUP BY CUBE(region, product);` },
    { title:"Recursive CTE & Date Spine", difficulty:"Hard", usecase:"Org charts, date spine, bill of materials",
      code:`-- Employee hierarchy
WITH RECURSIVE org AS (
  SELECT id, name, manager_id, 1 AS lvl FROM employees WHERE manager_id IS NULL
  UNION ALL
  SELECT e.id,e.name,e.manager_id,o.lvl+1 FROM employees e JOIN org o ON e.manager_id=o.id
)
SELECT * FROM org ORDER BY lvl;

-- Date spine (all dates in range)
WITH RECURSIVE dates AS (
  SELECT '2025-01-01'::DATE AS dt
  UNION ALL
  SELECT dt + INTERVAL '1 day' FROM dates WHERE dt<'2025-12-31'
)
SELECT dt FROM dates;

-- Fill gaps: join spine to data
SELECT ds.dt, COALESCE(d.rev,0) AS revenue
FROM dates ds LEFT JOIN daily_sales d ON ds.dt=d.date;` },
    { title:"Pivot Table (CASE-based)", difficulty:"Hard", usecase:"Report generation, wide-format analytics",
      code:`-- Pivot rows to columns
SELECT dept,
  SUM(CASE WHEN yr=2023 THEN salary END) AS sal_2023,
  SUM(CASE WHEN yr=2024 THEN salary END) AS sal_2024,
  SUM(CASE WHEN yr=2025 THEN salary END) AS sal_2025
FROM emp_salaries GROUP BY dept;

-- Count pivot: orders per status per month
SELECT DATE_TRUNC('month',order_date) AS month,
  COUNT(CASE WHEN status='pending' THEN 1 END) AS pending,
  COUNT(CASE WHEN status='shipped' THEN 1 END) AS shipped,
  COUNT(CASE WHEN status='delivered' THEN 1 END) AS delivered
FROM orders GROUP BY 1 ORDER BY 1;` },
    { title:"Consecutive Login Days", difficulty:"Hard", usecase:"User retention, engagement streak metrics",
      code:`WITH base AS (
  SELECT user_id, login_date,
    login_date - CAST(ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY login_date) AS INT) AS grp
  FROM (SELECT DISTINCT user_id, login_date FROM logins) t
),
streaks AS (
  SELECT user_id, grp, COUNT(*) AS streak_len FROM base GROUP BY user_id, grp
)
SELECT DISTINCT user_id FROM streaks WHERE streak_len>=3;` },
    { title:"Gap and Island Problem", difficulty:"Hard", usecase:"Session analysis, contiguous event grouping",
      code:`-- Continuous activity ranges per user
WITH base AS (
  SELECT user_id, active_date,
    active_date - CAST(ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY active_date) AS INT) AS island_id
  FROM user_activity
)
SELECT user_id, MIN(active_date) AS start_dt, MAX(active_date) AS end_dt, COUNT(*) AS days_active
FROM base GROUP BY user_id, island_id ORDER BY user_id, start_dt;` },
  ]},
  { section:"SQL", category:"Performance & DE Patterns", emoji:"⚙️", color:"#FB8500", items:[
    { title:"Index Types & Design", difficulty:"Medium", usecase:"Database performance tuning",
      code:`-- B-Tree (default): equality + range queries
CREATE INDEX idx_salary ON employees(salary);

-- Composite index (leftmost rule!)
CREATE INDEX idx_dept_sal ON employees(dept_id, salary);
-- Good: WHERE dept_id=? AND salary>?
-- NOT used: WHERE salary>? only

-- Partial index: only active records
CREATE INDEX idx_active_email ON users(email) WHERE is_active=TRUE;

-- Covering index: no heap fetch needed
CREATE INDEX idx_cover ON employees(dept_id) INCLUDE (name, salary);

-- EXPLAIN to check usage
EXPLAIN ANALYZE SELECT * FROM employees WHERE salary>80000;` },
    { title:"SCD Type 2 Pattern", difficulty:"Hard", usecase:"Dimension history tracking in data warehouse",
      code:`CREATE TABLE dim_customer (
  sk BIGINT PRIMARY KEY, customer_id INT,
  name VARCHAR, city VARCHAR,
  eff_from DATE, eff_to DATE, is_current BOOLEAN
);

-- Expire old + insert new
BEGIN;
UPDATE dim_customer SET eff_to=CURRENT_DATE-1, is_current=FALSE
WHERE customer_id=101 AND is_current=TRUE;
INSERT INTO dim_customer VALUES (nextval('sk_seq'),101,'Rahul','Mumbai',CURRENT_DATE,NULL,TRUE);
COMMIT;

-- Point-in-time query
SELECT * FROM dim_customer WHERE customer_id=101
  AND eff_from<='2024-06-01' AND (eff_to>='2024-06-01' OR eff_to IS NULL);` },
    { title:"UPSERT / MERGE", difficulty:"Medium", usecase:"Incremental ETL loads, CDC merge",
      code:`-- PostgreSQL: INSERT ... ON CONFLICT
INSERT INTO products (id, name, price, updated_at)
VALUES (101,'Widget',29.99,NOW())
ON CONFLICT (id) DO UPDATE SET
  name=EXCLUDED.name, price=EXCLUDED.price, updated_at=EXCLUDED.updated_at;

-- Standard SQL MERGE (BigQuery, Snowflake, SQL Server)
MERGE INTO target t USING source s ON t.id=s.id
WHEN MATCHED AND s.updated_at>t.updated_at THEN
  UPDATE SET t.value=s.value, t.updated_at=s.updated_at
WHEN NOT MATCHED THEN
  INSERT (id,value,updated_at) VALUES (s.id,s.value,s.updated_at)
WHEN NOT MATCHED BY SOURCE THEN DELETE;` },
    { title:"JSON & Array Processing", difficulty:"Medium", usecase:"Semi-structured data, nested JSON flattening",
      code:`-- Extract JSON fields (PostgreSQL)
SELECT id, data->>'name' AS name, data->'address'->>'city' AS city FROM customers;

-- Unnest JSON array to rows
SELECT id, jsonb_array_elements(tags) AS tag FROM articles;

-- BigQuery: UNNEST
SELECT order_id, item.name, item.qty FROM orders, UNNEST(items) AS item;

-- Spark SQL: explode
SELECT order_id, explode(items) AS item FROM orders;

-- MySQL JSON_EXTRACT
SELECT id, JSON_EXTRACT(payload,'$.event_type') AS evt FROM events;` },
    { title:"Materialized Views & Partitioning", difficulty:"Hard", usecase:"BI dashboard acceleration, big table management",
      code:`-- Materialized view for pre-aggregated data
CREATE MATERIALIZED VIEW monthly_revenue AS
SELECT DATE_TRUNC('month',order_date) AS month, region, SUM(amount) AS revenue
FROM orders GROUP BY 1,2;

REFRESH MATERIALIZED VIEW CONCURRENTLY monthly_revenue;

-- Range partitioning by date
CREATE TABLE events (id BIGINT, ts TIMESTAMP, data JSONB) PARTITION BY RANGE(ts);
CREATE TABLE events_2025_q1 PARTITION OF events FOR VALUES FROM ('2025-01-01') TO ('2025-04-01');
CREATE TABLE events_2025_q2 PARTITION OF events FOR VALUES FROM ('2025-04-01') TO ('2025-07-01');

-- Partition pruning: only reads relevant partition
SELECT * FROM events WHERE ts BETWEEN '2025-02-01' AND '2025-02-28';` },
  ]},
];

// ─────────────────────────────────────────────────────────────
// DATA ENGINEERING NOTES
// ─────────────────────────────────────────────────────────────
const DE_NOTES = [
  { category:"ETL & Pipeline Design", emoji:"🔄", color:"#00D4AA", notes:[
    { title:"ETL vs ELT", content:`ETL (Extract → Transform → Load): Transform data BEFORE loading into warehouse. Used when target has limited compute.

ELT (Extract → Load → Transform): Load raw data first, transform INSIDE warehouse. Modern approach (BigQuery, Snowflake, Redshift). Leverages cloud compute power.

Key Difference: ETL transforms on separate compute. ELT uses warehouse SQL power.

When to use ETL: Legacy systems, sensitive data masking pre-load, complex business logic.
When to use ELT: Cloud DW, large scale, raw data preservation, dbt-style transforms.` },
    { title:"Batch vs Stream Processing", content:`BATCH PROCESSING:
- Process data in chunks at scheduled intervals
- Tools: Apache Spark, Hadoop MapReduce, SQL jobs
- Latency: Minutes to hours
- Use cases: Daily reports, monthly billing, ML training
- Advantages: Simple, cost-effective, retry-friendly

STREAM PROCESSING:
- Process data event-by-event in real time
- Tools: Apache Kafka, Apache Flink, Spark Streaming, Kinesis
- Latency: Milliseconds to seconds
- Use cases: Fraud detection, live dashboards, alerting
- Advantages: Real-time insights, immediate action

MICRO-BATCH: Middle ground — Spark Structured Streaming processes small batches frequently (e.g., every 1 second).` },
    { title:"Pipeline Design Patterns", content:`LAMBDA ARCHITECTURE:
- Batch Layer: Full reprocessing, accurate, slow
- Speed Layer: Real-time, approximate, fast
- Serving Layer: Merged results
- Problem: Two codebases to maintain

KAPPA ARCHITECTURE:
- Only streaming layer (Kafka + Flink)
- Reprocess by replaying from Kafka topic
- Simpler: one codebase

MEDALLION ARCHITECTURE (Databricks):
- Bronze: Raw ingested data (as-is)
- Silver: Cleaned, validated, joined data
- Gold: Business-level aggregations, analytics-ready

SIDECAR PATTERN: Companion process for monitoring/logging alongside main pipeline.` },
    { title:"Data Quality Checks", content:`Types of DQ checks to implement:

1. COMPLETENESS: No missing critical fields
   → COUNT(*) WHERE col IS NULL / total_count

2. UNIQUENESS: No duplicate primary keys
   → GROUP BY pk HAVING COUNT(*) > 1

3. VALIDITY: Data within expected ranges/formats
   → WHERE age < 0 OR age > 150

4. CONSISTENCY: Values match across systems
   → JOIN between source and target, compare counts

5. TIMELINESS: Data arrives on time
   → MAX(event_time) should be within SLA window

6. REFERENTIAL INTEGRITY: Foreign keys exist
   → LEFT JOIN + IS NULL check

Tools: Great Expectations, dbt tests, Soda Core, Monte Carlo` },
  ]},
  { category:"Apache Spark", emoji:"⚡", color:"#FF6B6B", notes:[
    { title:"Spark Architecture", content:`DRIVER: Coordinates the job, creates SparkContext, builds DAG, schedules tasks.

CLUSTER MANAGER: Allocates resources (YARN, Mesos, Kubernetes, Standalone).

EXECUTOR: JVM process on worker nodes, runs tasks, stores data in cache.

DAG (Directed Acyclic Graph): Spark builds a logical plan. Each action triggers a Job → split into Stages → split into Tasks.

STAGES: Separated by shuffle operations (groupBy, join, repartition).
Wide Transformations (shuffle): groupByKey, reduceByKey, join, repartition
Narrow Transformations (no shuffle): map, filter, select, withColumn

KEY INSIGHT: Narrow transformations can be pipelined in same stage. Wide transformations always create a new stage boundary.` },
    { title:"RDD vs DataFrame vs Dataset", content:`RDD (Resilient Distributed Dataset):
- Low-level, no schema, Python objects
- Type-safe but no query optimization
- When to use: Complex unstructured data, ML pipelines

DataFrame:
- Distributed table with named columns
- Schema-aware, Catalyst optimizer applies
- Use Spark SQL or PySpark API
- Most common for DE work

Dataset (Scala/Java only):
- Type-safe DataFrame
- Compile-time type checking

PERFORMANCE: DataFrame >> RDD because Catalyst optimizer generates efficient code. Always prefer DataFrame/SQL over RDD for structured data.

df.explain()  # Shows physical plan
df.explain(True)  # Shows all plan stages` },
    { title:"Spark Optimizations", content:`1. BROADCAST JOIN: Small table (< spark.sql.autoBroadcastJoinThreshold, default 10MB) broadcast to all executors. Avoids shuffle.
   from pyspark.sql.functions import broadcast
   df1.join(broadcast(df2), "key")

2. PARTITIONING:
   df.repartition(n) — full shuffle, even partitions
   df.coalesce(n) — reduce partitions, no full shuffle
   df.repartition("date_col") — partition by column

3. CACHING:
   df.cache()  # MEMORY_AND_DISK
   df.persist(StorageLevel.MEMORY_ONLY)
   df.unpersist()  # Free memory

4. AVOID:
   - groupByKey() → use reduceByKey() or aggregateByKey()
   - UDFs in Python (use built-in Spark functions)
   - collect() on large datasets

5. ADAPTIVE QUERY EXECUTION (AQE): Auto-optimizes at runtime. Enable: spark.sql.adaptive.enabled=true

6. PREDICATE PUSHDOWN: Filter data before reading (Parquet/ORC). Always filter early!` },
    { title:"Spark Joins Deep Dive", content:`JOIN STRATEGIES:

BROADCAST HASH JOIN:
- Smallest table fits in memory
- No shuffle on large table
- Best for fact + small dimension

SORT MERGE JOIN (default for large tables):
- Both sides sorted and merged
- Requires shuffle + sort
- Works for any size

SHUFFLE HASH JOIN:
- Hash partitioned on join key
- Works when one side is small-medium

SKEW JOIN:
- Problem: One key has too many values → slow partition
- Solutions:
  1. spark.sql.adaptive.skewJoin.enabled=true (AQE)
  2. Salt the skewed key: add random prefix (0-N)
  3. Broadcast the small side

Cross Join: Cartesian product — NEVER on large tables!` },
  ]},
  { category:"Kafka & Streaming", emoji:"📨", color:"#FFD93D", notes:[
    { title:"Kafka Architecture", content:`CORE CONCEPTS:

TOPIC: Named stream of records. Logical grouping.

PARTITION: Physical unit of parallelism. Each partition is an ordered, immutable log. Records get offset (monotonically increasing ID).

PRODUCER: Writes records to topics. Chooses partition (round-robin, key-hash, or custom).

CONSUMER: Reads records from partitions. Tracks position via offset.

CONSUMER GROUP: Multiple consumers sharing work. Each partition assigned to exactly ONE consumer in the group.

BROKER: Kafka server. Stores partition data.

ZOOKEEPER / KRaft: Manages broker metadata, leader election (KRaft replaces ZooKeeper in newer versions).

REPLICATION: Each partition has 1 leader + N replicas. Leader handles all reads/writes. Replicas provide fault tolerance.

KEY INSIGHT: #partitions = max parallelism in a consumer group. If partitions < consumers, some consumers are idle.` },
    { title:"Kafka Delivery Semantics", content:`AT MOST ONCE:
- Message delivered 0 or 1 time
- Producer doesn't retry on failure
- Consumer commits offset before processing
- Fast but data loss possible
- Use case: Metrics where gaps are OK

AT LEAST ONCE (default):
- Message delivered 1 or more times
- Producer retries on failure
- Consumer commits after processing
- Duplicates possible
- Use case: Most streaming pipelines (make consumer idempotent)

EXACTLY ONCE:
- Message delivered exactly 1 time
- Requires: idempotent producer + transactional API
- enable.idempotence=true
- Higher overhead
- Use case: Financial transactions, billing

IDEMPOTENT CONSUMER: Process duplicate messages safely.
→ Use upsert/MERGE instead of INSERT
→ Track processed offsets in DB
→ Use unique message IDs` },
    { title:"Kafka Producer & Consumer Config", content:`PRODUCER KEY CONFIGS:
acks=0      # No wait (fastest, data loss risk)
acks=1      # Leader ack only
acks=all    # All replicas ack (safest)

retries=3                    # Retry on failure
retry.backoff.ms=100         # Wait between retries
enable.idempotence=true      # Exactly-once producer
compression.type=snappy      # Compress data (lz4/gzip/snappy)
batch.size=16384             # Max bytes per batch
linger.ms=5                  # Wait Nms to fill batch

CONSUMER KEY CONFIGS:
group.id=my-group
auto.offset.reset=earliest   # Start from beginning if no offset
enable.auto.commit=false     # Manual commit for at-least-once
max.poll.records=500         # Records per poll()
session.timeout.ms=10000     # Heartbeat timeout

MANUAL COMMIT PATTERN:
records = consumer.poll(1000)
process(records)             # Process first
consumer.commitSync()        # Then commit` },
  ]},
  { category:"Data Warehouse & Modeling", emoji:"🏗️", color:"#C77DFF", notes:[
    { title:"Star Schema vs Snowflake Schema", content:`STAR SCHEMA:
- Central FACT table surrounded by DIMENSION tables
- Dimensions are denormalized (flat, wide tables)
- Fewer JOINs → faster queries
- More storage (redundant data in dims)
- Best for: BI/analytics, Redshift, BigQuery, Snowflake

FACT TABLE:
- Contains measurable events/metrics (sales, clicks, transactions)
- Has foreign keys to all dimension tables
- Grain = one row per event

DIMENSION TABLE:
- Descriptive attributes (customer, product, date, geography)
- Surrogate key + natural key
- Slowly Changing Dimensions (SCD)

SNOWFLAKE SCHEMA:
- Dimensions are normalized (multiple related tables)
- More JOINs → slower queries
- Less storage
- Best for: OLTP-like access patterns

DATE DIMENSION: Always create a date dim!
date_key, full_date, year, quarter, month, week, day_of_week, is_weekend, is_holiday, fiscal_year...` },
    { title:"Slowly Changing Dimensions (SCD)", content:`SCD TYPE 0: Don't track changes (static data: birth date)

SCD TYPE 1: Overwrite old value
- Simple, no history
- Use when history doesn't matter
- UPDATE SET city = 'Mumbai' WHERE customer_id = 101

SCD TYPE 2: Add new row, expire old
- Full history preserved
- Columns: effective_from, effective_to, is_current
- Surrogate key for each version
- Most common in DW
- Complex but powerful

SCD TYPE 3: Add new column for previous value
- Limited history (current + previous only)
- Column: current_city, previous_city
- Simple but limited

SCD TYPE 4: History table + current table
- Separate hist table for old values
- Current table always has latest

SCD TYPE 6 = 1+2+3 hybrid:
- New row + overwrite current + previous column` },
    { title:"Kimball vs Inmon Methodology", content:`KIMBALL (Bottom-Up):
- Start with department-specific data marts
- Star schemas, business-friendly
- Faster time to value
- Used by: Most modern cloud DW teams
- Tools: dbt, Looker

INMON (Top-Down):
- Central normalized enterprise data warehouse first
- Then department data marts
- 3NF (Third Normal Form) in core DW
- Longer to build, more consistent
- Used by: Large enterprises, banks

DATA VAULT (Hybrid):
- Designed for agility + auditability
- 3 components: Hubs (business keys), Links (relationships), Satellites (attributes)
- Append-only, full history, parallel loading
- Good for regulatory requirements

MODERN APPROACH: Lakehouse
- Raw data in data lake (S3/GCS/ADLS)
- Bronze→Silver→Gold (Medallion)
- Open formats: Delta Lake, Apache Iceberg, Apache Hudi
- ACID transactions on object storage` },
  ]},
  { category:"Cloud & Tools", emoji:"☁️", color:"#3A86FF", notes:[
    { title:"BigQuery Best Practices", content:`PARTITION TABLES:
-- Partition by date (reduces bytes scanned)
CREATE TABLE dataset.events
PARTITION BY DATE(event_timestamp)
OPTIONS (require_partition_filter=true);

CLUSTER TABLES:
-- Cluster by frequently filtered columns
CREATE TABLE dataset.orders
PARTITION BY order_date
CLUSTER BY region, customer_id;

COST OPTIMIZATION:
- Use partitioning + clustering → reduce bytes scanned
- SELECT only needed columns (no SELECT *)
- Use APPROX_COUNT_DISTINCT vs COUNT(DISTINCT)
- Cache results: 24hr free cache
- Preview in UI to see estimated bytes

PERFORMANCE:
- Avoid self-joins (use window functions)
- Use ARRAY/STRUCT for nested data
- Materialize heavy CTEs
- Use INFORMATION_SCHEMA for audit

SLOTS: Unit of BigQuery compute. Flex slots for spiky workloads.` },
    { title:"dbt Core Concepts", content:`dbt (data build tool) transforms data IN your warehouse using SQL.

PROJECT STRUCTURE:
models/
  staging/      ← source cleaning (1:1 with source)
  intermediate/ ← business logic joins
  marts/        ← final analytics tables (star schema)

MODEL TYPES:
{{ config(materialized='view') }}       ← no storage, always fresh
{{ config(materialized='table') }}      ← full rebuild each run
{{ config(materialized='incremental') }}← only process new rows
{{ config(materialized='ephemeral') }}  ← CTE, not stored

INCREMENTAL MODEL:
{% if is_incremental() %}
  WHERE event_date > (SELECT MAX(event_date) FROM {{ this }})
{% endif %}

TESTS:
- unique, not_null, accepted_values, relationships (built-in)
- Custom SQL tests
- dbt test

JINJA MACROS: Reusable SQL snippets
{% macro cents_to_dollars(col) %}
  ({{ col }} / 100.0)
{% endmacro %}

REF & SOURCE:
FROM {{ ref('stg_orders') }}     ← depends on dbt model
FROM {{ source('raw','orders') }} ← raw source table` },
    { title:"Airflow DAG Design", content:`Apache Airflow: Workflow orchestration tool.

KEY CONCEPTS:
DAG: Directed Acyclic Graph of tasks
Task: Unit of work (PythonOperator, BashOperator, SparkSubmitOperator)
Operator: Template for task type
Schedule: Cron or timedelta
XCom: Cross-task communication (small data only!)
Sensor: Waits for external condition

DAG DESIGN BEST PRACTICES:
1. Idempotent tasks: Re-running same task = same result
2. Small granular tasks: Easier retry and monitoring
3. Don't use XCom for large data: Use S3/GCS instead
4. Set retries and retry_delay on tasks
5. Use depends_on_past=False for backfills
6. Set SLAs on critical tasks

TASK DEPENDENCIES:
task_a >> task_b          # a runs before b
task_a >> [task_b, task_c] # parallel after a
[task_b, task_c] >> task_d # merge before d

COMMON OPERATORS:
PythonOperator: Run Python function
BashOperator: Run shell command
SparkSubmitOperator: Submit Spark job
BigQueryOperator: Run BQ query
S3ToRedshiftOperator: Load data
HttpSensor: Wait for API response
FileSensor: Wait for file to appear` },
    { title:"Python for Data Engineering", content:`ESSENTIAL LIBRARIES:

pandas: In-memory data manipulation
  df = pd.read_csv(); df.groupby(); df.merge(); df.to_parquet()

pyspark: Distributed processing
  spark.read.parquet(); df.groupBy().agg(); df.write.partitionBy()

boto3: AWS SDK (S3, Glue, Lambda)
  s3.get_object(Bucket=b, Key=k)
  s3.upload_file(file, bucket, key)

google-cloud-bigquery: BigQuery client
  client.query(sql).to_dataframe()

sqlalchemy: Database ORM + connections
  engine = create_engine(conn_string)
  pd.read_sql(query, engine)

pyarrow: Fast columnar data (Parquet, Arrow format)
apache-beam: Batch + streaming unified model (Dataflow)
confluent-kafka: Kafka producer/consumer
great-expectations: Data quality validation
prefect / dagster: Modern workflow orchestrators

PARQUET vs CSV:
- Parquet: Columnar, compressed, schema, fast for analytics
- CSV: Row-based, human-readable, no schema, slow for analytics
- Always use Parquet/ORC for data lakes!` },
  ]},
  { category:"System Design for DE", emoji:"🎯", color:"#06D6A0", notes:[
    { title:"Design a Data Pipeline", content:`COMMON INTERVIEW QUESTION: Design a real-time analytics pipeline.

FRAMEWORK:
1. Clarify requirements: batch/stream? latency SLA? scale? cost?
2. Identify sources and sinks
3. Choose ingestion method
4. Choose processing engine
5. Choose storage format and destination
6. Handle reliability and monitoring

EXAMPLE: Design pipeline for e-commerce clickstream analytics

INGESTION: Kafka (producers = web servers sending click events)
PROCESSING: Apache Flink or Spark Structured Streaming
ENRICHMENT: Join with product/user dims from Redis cache
STORAGE:
  - Raw events → S3 (Bronze layer)
  - Aggregated metrics → BigQuery (Gold layer)
  - Real-time counts → Redis / DynamoDB
SERVING: BI tool (Looker/Tableau) on BigQuery, API on Redis
MONITORING: Kafka consumer lag, pipeline latency, data quality checks

RELIABILITY:
- Exactly-once semantics in Flink
- Dead letter queue for failed messages
- Checkpointing every 60s
- Alerting on consumer lag > threshold` },
    { title:"Data Lake vs Data Warehouse vs Lakehouse", content:`DATA LAKE:
- Raw data in object storage (S3, GCS, ADLS)
- All formats: JSON, CSV, Parquet, images, logs
- Schema on read (define schema when querying)
- Cheap storage, flexible
- Problem: Becomes "data swamp" without governance
- Tools: S3 + Glue, ADLS + Data Factory

DATA WAREHOUSE:
- Structured, processed data
- Schema on write (enforced when loading)
- Fast analytics queries
- Expensive storage, less flexible
- Tools: Snowflake, BigQuery, Redshift, Synapse

LAKEHOUSE (Modern):
- Combines best of both
- Raw storage (cheap) + DW performance
- Open table formats: Delta Lake, Apache Iceberg, Apache Hudi
- ACID transactions on object storage
- Schema evolution, time travel, upserts
- Tools: Databricks (Delta), Apache Iceberg on Snowflake/BigQuery

ICEBERG vs DELTA LAKE vs HUDI:
Iceberg: Open standard, multi-engine support
Delta Lake: Databricks-native, great Spark integration
Hudi: Uber-created, good for record-level upserts (CDC)` },
    { title:"CDC (Change Data Capture)", content:`CDC = Capturing every INSERT, UPDATE, DELETE from a source database in real-time.

METHODS:

1. TIMESTAMP-BASED:
   SELECT * FROM orders WHERE updated_at > last_run_time
   Pros: Simple. Cons: Misses hard deletes, needs updated_at column

2. LOG-BASED (recommended):
   Read database transaction log (binlog in MySQL, WAL in PostgreSQL)
   Pros: Captures all changes including deletes, low impact on source
   Tools: Debezium (most popular), AWS DMS, Fivetran, Airbyte

3. TRIGGERS:
   Database triggers write changes to audit table
   Pros: Accurate. Cons: High overhead on source DB

DEBEZIUM FLOW:
MySQL → Debezium Connector → Kafka Topic → Consumer → Target (DW/Lake)

Each Kafka message contains:
- before: row state before change
- after: row state after change
- op: c(create), u(update), d(delete)

USE IN DW: Apply CDC events as UPSERT/DELETE to maintain current state or append to history table (SCD2)` },
  ]},
];

// ─────────────────────────────────────────────────────────────
// HIGHLIGHT
// ─────────────────────────────────────────────────────────────
function highlight(code, isSql) {
  if (isSql) {
    return code
      .replace(/(--.*$)/gm, '<span style="color:#4A6A80;font-style:italic">$1</span>')
      .replace(/\b(SELECT|FROM|WHERE|JOIN|INNER|LEFT|RIGHT|FULL|OUTER|ON|GROUP BY|HAVING|ORDER BY|LIMIT|OFFSET|UNION|ALL|DISTINCT|AS|CASE|WHEN|THEN|ELSE|END|AND|OR|NOT|IN|EXISTS|NULL|IS|BETWEEN|LIKE|OVER|PARTITION BY|ROWS|RANGE|UNBOUNDED|PRECEDING|FOLLOWING|CURRENT ROW|CREATE|TABLE|INDEX|VIEW|MATERIALIZED|REFRESH|EXPLAIN|ANALYZE|INTO|VALUES|SET|CONFLICT|DO|USING|MATCHED|WITH|RECURSIVE|BEGIN|COMMIT|DELETE|INSERT|UPDATE|MERGE|FOR VALUES|PARTITION OF|BY|RETURNS)\b/gi,
        '<span style="color:#82AAFF;font-weight:600">$1</span>')
      .replace(/\b(COUNT|SUM|AVG|MAX|MIN|COALESCE|NULLIF|DATE_TRUNC|ROW_NUMBER|RANK|DENSE_RANK|LAG|LEAD|NTILE|PERCENT_RANK|CUME_DIST|FIRST_VALUE|LAST_VALUE|NTH_VALUE|NOW|CURRENT_DATE|GENERATE_SERIES|UNNEST|EXPLODE|JSON_EXTRACT|CAST|ROUND|INTERVAL|nextval|to_tsvector|APPROX_COUNT_DISTINCT)\b/gi,
        '<span style="color:#C792EA">$1</span>')
      .replace(/('.*?')/g,'<span style="color:#C3E88D">$1</span>')
      .replace(/\b(\d+)\b/g,'<span style="color:#F78C6C">$1</span>');
  }
  return code
    .replace(/(def |class |return |if |else:|elif |while |for |in |not |and |or |True|False|None|import |from |lambda |self\.|__init__|with |pass |break |continue )/g,
      '<span style="color:#C792EA">$1</span>')
    .replace(/(#.*$)/gm,'<span style="color:#4A6A80;font-style:italic">$1</span>')
    .replace(/(".*?"|'.*?')/g,'<span style="color:#C3E88D">$1</span>')
    .replace(/\b(\d+)\b/g,'<span style="color:#F78C6C">$1</span>');
}

const diffColor = { Easy:"#00D4AA", Medium:"#FFD93D", Hard:"#FF6B6B" };
const TABS = ["🧠 Questions","📒 DE Notes","🐍 Compiler","📊 Progress"];

// ─────────────────────────────────────────────────────────────
// STORAGE HELPERS
// ─────────────────────────────────────────────────────────────
async function loadFromStorage(key, fallback) {
  try { const r = await window.storage.get(key); return r ? JSON.parse(r.value) : fallback; }
  catch { return fallback; }
}
async function saveToStorage(key, val) {
  try { await window.storage.set(key, JSON.stringify(val)); } catch {}
}

// ─────────────────────────────────────────────────────────────
// COMPONENTS
// ─────────────────────────────────────────────────────────────
function LoginScreen({ onLogin }) {
  const [user, setUser] = useState(""); const [pass, setPass] = useState("");
  const [isReg, setIsReg] = useState(false); const [err, setErr] = useState("");
  const handle = async () => {
    if (!user.trim() || !pass.trim()) { setErr("Fill both fields"); return; }
    const key = "users-db";
    const users = await loadFromStorage(key, {});
    if (isReg) {
      if (users[user]) { setErr("Username already exists"); return; }
      users[user] = pass; await saveToStorage(key, users);
      onLogin(user);
    } else {
      if (!users[user] || users[user] !== pass) { setErr("Invalid credentials"); return; }
      onLogin(user);
    }
  };
  const inp = { background:"#0A0F1E", border:"1px solid #1E2A40", borderRadius:8, padding:"10px 14px", color:"#D0DCF0", fontSize:13, fontFamily:"inherit", outline:"none", width:"100%", boxSizing:"border-box" };
  return (
    <div style={{minHeight:"100vh",background:"#06080F",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"'Fira Code',monospace"}}>
      <div style={{width:360,background:"#0A0F1E",border:"1px solid #1E2A40",borderRadius:16,padding:32}}>
        <div style={{textAlign:"center",marginBottom:24}}>
          <div style={{fontSize:36,marginBottom:8}}>⚙️</div>
          <div style={{fontSize:18,fontWeight:700,color:"#FFF"}}>DE Interview Prep</div>
          <div style={{fontSize:11,color:"#3A5070",marginTop:4}}>Your progress saves automatically</div>
        </div>
        <div style={{marginBottom:14}}>
          <div style={{fontSize:11,color:"#4A6080",marginBottom:6}}>Username</div>
          <input style={inp} value={user} onChange={e=>setUser(e.target.value)} placeholder="Enter username" onKeyDown={e=>e.key==="Enter"&&handle()}/>
        </div>
        <div style={{marginBottom:20}}>
          <div style={{fontSize:11,color:"#4A6080",marginBottom:6}}>Password</div>
          <input style={inp} type="password" value={pass} onChange={e=>setPass(e.target.value)} placeholder="Enter password" onKeyDown={e=>e.key==="Enter"&&handle()}/>
        </div>
        {err && <div style={{color:"#FF6B6B",fontSize:11,marginBottom:12,textAlign:"center"}}>{err}</div>}
        <button onClick={handle} style={{width:"100%",padding:"11px",borderRadius:8,background:"linear-gradient(135deg,#00D4AA,#3A86FF)",border:"none",color:"#FFF",fontWeight:700,fontSize:13,cursor:"pointer",fontFamily:"inherit"}}>
          {isReg?"Create Account":"Sign In"}
        </button>
        <div style={{textAlign:"center",marginTop:14,fontSize:11,color:"#3A5070",cursor:"pointer"}} onClick={()=>{setIsReg(!isReg);setErr("");}}>
          {isReg?"Already have account? Sign In":"New user? Register"}
        </div>
      </div>
    </div>
  );
}

const STARTER_CODE = `# 🐍 Python Compiler — Powered by Pyodide (runs in browser!)
# Try the DSA question solution below or write your own code.

def two_sum(arr, target):
    table = {}
    for i in range(len(arr)):
        comp = target - arr[i]
        if comp in table:
            return [table[comp], i]
        table[arr[i]] = i
    return []

def fibonacci(n):
    a, b = 0, 1
    result = []
    for _ in range(n):
        result.append(a)
        a, b = b, a + b
    return result

print("Two Sum result:", two_sum([2, 7, 11, 15], 9))
print("Fibonacci(10):", fibonacci(10))
print("Data Engineer ready! 🚀")
`;

function PythonCompiler() {
  const [code, setCode]       = useState(STARTER_CODE);
  const [output, setOutput]   = useState("");
  const [status, setStatus]   = useState("idle"); // idle | loading-pyodide | ready | running | error
  const pyRef  = useRef(null);
  const scriptInjected = useRef(false);

  // ── Dynamically inject Pyodide script once ──
  useEffect(() => {
    if (scriptInjected.current) return;
    scriptInjected.current = true;

    // If already loaded by a parent frame, use it
    if (window.loadPyodide) { initPyodide(); return; }

    setStatus("loading-pyodide");
    const s = document.createElement("script");
    s.src = "https://cdn.jsdelivr.net/pyodide/v0.24.1/full/pyodide.js";
    s.onload  = () => initPyodide();
    s.onerror = () => setStatus("error");
    document.head.appendChild(s);
  }, []);

  async function initPyodide() {
    try {
      setStatus("loading-pyodide");
      const py = await window.loadPyodide({
        indexURL: "https://cdn.jsdelivr.net/pyodide/v0.24.1/full/"
      });
      // Pre-warm: redirect stdout/stderr once
      await py.runPythonAsync(`
import sys, io as _io
class _Capture:
    def __init__(self): self._buf = _io.StringIO()
    def write(self, s): self._buf.write(s)
    def flush(self): pass
    def getvalue(self): v = self._buf.getvalue(); self._buf = _io.StringIO(); return v
_cap = _Capture()
sys.stdout = _cap
sys.stderr = _cap
`);
      pyRef.current = py;
      setStatus("ready");
    } catch(e) {
      setStatus("error");
    }
  }

  const run = async () => {
    if (!pyRef.current) {
      setOutput("❌ Python runtime not ready yet. Please wait a moment and try again.");
      return;
    }
    setStatus("running");
    setOutput("");
    try {
      await pyRef.current.runPythonAsync(code);
      const captured = pyRef.current.globals.get("_cap").getvalue();
      setOutput(captured || "✅ Code ran successfully (no print output)");
    } catch(e) {
      setOutput("❌ " + (e.message || String(e)));
    }
    setStatus("ready");
  };

  const statusLabel = {
    "idle":            { text:"⏳ Initialising...",      color:"#4A6080" },
    "loading-pyodide": { text:"⏳ Loading Python (~5s)…", color:"#FFD93D" },
    "ready":           { text:"✅ Python ready",          color:"#00D4AA" },
    "running":         { text:"⚙️  Running…",             color:"#3A86FF" },
    "error":           { text:"❌ Load failed — refresh", color:"#FF6B6B" },
  }[status] || { text:"", color:"#4A6080" };

  const isRunning = status === "running";
  const canRun    = status === "ready" && !isRunning;

  const taStyle = {
    width:"100%", flex:"1 1 0", minHeight:240,
    background:"#080C18", border:"1px solid #1A2640",
    borderRadius:8, padding:"14px 16px",
    color:"#C8D8F0", fontSize:12,
    fontFamily:"'Fira Code','Cascadia Code',monospace",
    lineHeight:1.85, resize:"vertical", outline:"none",
    boxSizing:"border-box", tabSize:4,
  };

  return (
    <div style={{
      padding:20, display:"flex", flexDirection:"column",
      gap:14, height:"100%", boxSizing:"border-box", overflow:"hidden"
    }}>
      {/* ── toolbar ── */}
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",flexShrink:0}}>
        <div>
          <div style={{fontSize:15,fontWeight:700,color:"#FFF"}}>🐍 Python Compiler</div>
          <div style={{fontSize:10,color:"#3A5070",marginTop:2}}>
            Pyodide — real CPython running entirely in your browser
          </div>
        </div>
        <div style={{display:"flex",gap:8,alignItems:"center"}}>
          <span style={{fontSize:10,color:statusLabel.color,fontWeight:600}}>{statusLabel.text}</span>

          <button
            onClick={run}
            disabled={!canRun}
            style={{
              padding:"8px 22px", borderRadius:8, border:"none",
              background: canRun ? "linear-gradient(135deg,#00D4AA,#06D6A0)" : "#1A2640",
              color: canRun ? "#000" : "#3A5070",
              fontWeight:700, fontSize:12,
              cursor: canRun ? "pointer" : "not-allowed",
              fontFamily:"inherit", transition:"all .2s",
            }}
          >
            {isRunning ? "⚙️ Running…" : "▶ Run Code"}
          </button>

          <button
            onClick={() => { setCode(STARTER_CODE); setOutput(""); }}
            style={{
              padding:"8px 14px", borderRadius:8,
              border:"1px solid #1A2640", background:"transparent",
              color:"#4A6080", cursor:"pointer", fontSize:11, fontFamily:"inherit"
            }}
          >Reset</button>

          <button
            onClick={() => { setCode(""); setOutput(""); }}
            style={{
              padding:"8px 14px", borderRadius:8,
              border:"1px solid #1A2640", background:"transparent",
              color:"#4A6080", cursor:"pointer", fontSize:11, fontFamily:"inherit"
            }}
          >Clear</button>
        </div>
      </div>

      {/* ── editor + output split ── */}
      <div style={{display:"flex",gap:12,flex:1,minHeight:0}}>
        {/* Editor */}
        <div style={{flex:1,display:"flex",flexDirection:"column",gap:6,minWidth:0}}>
          <div style={{fontSize:9,color:"#2A4060",letterSpacing:1,textTransform:"uppercase",fontWeight:700}}>
            Editor — solution.py
          </div>
          <div style={{
            background:"#0B1020",border:"1px solid #1A2640",borderRadius:8,
            overflow:"hidden",display:"flex",flexDirection:"column",flex:1
          }}>
            {/* fake mac dots */}
            <div style={{display:"flex",gap:5,padding:"7px 12px",background:"#0A0E1C",borderBottom:"1px solid #141E30"}}>
              {["#FF5F56","#FFBD2E","#27C93F"].map((c,i)=>(
                <div key={i} style={{width:9,height:9,borderRadius:"50%",background:c}}/>
              ))}
              <span style={{marginLeft:8,fontSize:9,color:"#2A4060"}}>solution.py</span>
            </div>
            <textarea
              style={{...taStyle, borderRadius:0, border:"none", flex:1}}
              value={code}
              onChange={e => setCode(e.target.value)}
              spellCheck={false}
              onKeyDown={e => {
                // Tab inserts 4 spaces
                if (e.key === "Tab") {
                  e.preventDefault();
                  const s = e.target.selectionStart;
                  const end = e.target.selectionEnd;
                  const next = code.substring(0,s) + "    " + code.substring(end);
                  setCode(next);
                  requestAnimationFrame(() => {
                    e.target.selectionStart = e.target.selectionEnd = s + 4;
                  });
                }
                // Ctrl+Enter / Cmd+Enter → Run
                if ((e.ctrlKey || e.metaKey) && e.key === "Enter") { e.preventDefault(); if(canRun) run(); }
              }}
            />
          </div>
          <div style={{fontSize:9,color:"#2A4060"}}>
            💡 Tab = 4 spaces &nbsp;·&nbsp; Ctrl+Enter = Run
          </div>
        </div>

        {/* Output */}
        <div style={{width:340,display:"flex",flexDirection:"column",gap:6,flexShrink:0}}>
          <div style={{fontSize:9,color:"#2A4060",letterSpacing:1,textTransform:"uppercase",fontWeight:700}}>
            Output
          </div>
          <div style={{
            background:"#080C18",border:"1px solid #1A2640",borderRadius:8,
            padding:"14px 16px",flex:1,overflowY:"auto"
          }}>
            {isRunning ? (
              <div style={{color:"#3A86FF",fontSize:11,display:"flex",alignItems:"center",gap:8}}>
                <span style={{
                  display:"inline-block",width:10,height:10,borderRadius:"50%",
                  background:"#3A86FF",
                  animation:"pulse 1s ease-in-out infinite"
                }}/>
                Executing…
              </div>
            ) : output ? (
              <pre style={{
                margin:0, fontSize:11.5, lineHeight:1.8,
                color: output.startsWith("❌") ? "#FF6B6B" : "#A8E6C8",
                fontFamily:"'Fira Code',monospace",
                whiteSpace:"pre-wrap", wordBreak:"break-word"
              }}>{output}</pre>
            ) : (
              <div style={{color:"#1E2A40",fontSize:11,fontStyle:"italic"}}>
                // Output will appear here after you click Run
              </div>
            )}
          </div>

          {/* Quick snippets */}
          <div style={{fontSize:9,color:"#2A4060",fontWeight:700,letterSpacing:1,textTransform:"uppercase",marginTop:4}}>Quick Snippets</div>
          <div style={{display:"flex",flexDirection:"column",gap:4}}>
            {[
              ["List comprehension", "squares = [x**2 for x in range(1, 11)]\nprint(squares)"],
              ["Dict operations",    "d = {'a':1,'b':2,'c':3}\nprint({k:v for k,v in d.items() if v>1})"],
              ["String methods",     "s = 'data_engineer_2026'\nprint(s.upper().replace('_',' '))"],
              ["Class example",      "class Stack:\n    def __init__(self): self.items=[]\n    def push(self,v): self.items.append(v)\n    def pop(self): return self.items.pop()\ns=Stack(); s.push(1); s.push(2); print(s.pop())"],
            ].map(([label, snippet]) => (
              <button key={label} onClick={()=>setCode(snippet)}
                style={{
                  textAlign:"left",padding:"5px 9px",borderRadius:5,
                  border:"1px solid #1A2640",background:"transparent",
                  color:"#4A6080",cursor:"pointer",fontSize:10,fontFamily:"inherit",
                  transition:"color .15s"
                }}
              >→ {label}</button>
            ))}
          </div>
        </div>
      </div>

      <style>{`@keyframes pulse{0%,100%{opacity:1}50%{opacity:.3}}`}</style>
    </div>
  );
}

function ProgressView({ done, total, byDiff, byCat }) {
  const pct = total ? Math.round(done/total*100) : 0;
  const milestones = [
    { at:10, label:"Beginner", icon:"🌱" },
    { at:25, label:"Learner", icon:"📚" },
    { at:50, label:"Intermediate", icon:"⚡" },
    { at:75, label:"Advanced", icon:"🔥" },
    { at:90, label:"Expert", icon:"🏆" },
    { at:100, label:"Data Engineer Ready!", icon:"🚀" },
  ];
  const current = milestones.filter(m=>pct>=m.at).pop() || { label:"Getting Started", icon:"🎯" };
  const next = milestones.find(m=>pct<m.at);
  return (
    <div style={{padding:24,overflowY:"auto",height:"100%",boxSizing:"border-box"}}>
      <div style={{fontSize:15,fontWeight:700,color:"#FFF",marginBottom:20}}>📊 Your Progress Dashboard</div>
      {/* Main progress */}
      <div style={{background:"#0A0F1E",border:"1px solid #1E2A40",borderRadius:12,padding:24,marginBottom:16,textAlign:"center"}}>
        <div style={{fontSize:48,fontWeight:800,color:"#00D4AA",marginBottom:4}}>{pct}%</div>
        <div style={{fontSize:14,color:"#FFF",marginBottom:4}}>{current.icon} {current.label}</div>
        <div style={{fontSize:11,color:"#3A5070",marginBottom:16}}>{done} / {total} questions completed</div>
        <div style={{background:"#080C18",borderRadius:50,height:12,overflow:"hidden"}}>
          <div style={{height:"100%",width:`${pct}%`,background:"linear-gradient(90deg,#00D4AA,#3A86FF)",borderRadius:50,transition:"width .5s"}}/>
        </div>
        {next && <div style={{fontSize:11,color:"#3A5070",marginTop:10}}>Next milestone: {next.icon} {next.label} at {next.at}%</div>}
      </div>
      {/* Milestones */}
      <div style={{display:"flex",gap:8,flexWrap:"wrap",marginBottom:16}}>
        {milestones.map((m,i)=>(
          <div key={i} style={{flex:"1 1 130px",background:"#0A0F1E",border:`1px solid ${pct>=m.at?"#00D4AA30":"#1E2A40"}`,borderRadius:8,padding:"10px 12px",textAlign:"center",opacity:pct>=m.at?1:0.4}}>
            <div style={{fontSize:18}}>{m.icon}</div>
            <div style={{fontSize:10,color:pct>=m.at?"#00D4AA":"#3A5070",fontWeight:600,marginTop:4}}>{m.label}</div>
            <div style={{fontSize:9,color:"#1E2A40",marginTop:2}}>{m.at}%</div>
          </div>
        ))}
      </div>
      {/* By difficulty */}
      <div style={{background:"#0A0F1E",border:"1px solid #1E2A40",borderRadius:12,padding:16,marginBottom:16}}>
        <div style={{fontSize:12,fontWeight:600,color:"#8090A8",marginBottom:12}}>By Difficulty</div>
        {["Easy","Medium","Hard"].map(d=>{
          const { done:dd=0, total:dt=0 } = byDiff[d]||{};
          const p = dt ? Math.round(dd/dt*100) : 0;
          return (
            <div key={d} style={{marginBottom:10}}>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
                <span style={{fontSize:11,color:diffColor[d]}}>{d}</span>
                <span style={{fontSize:11,color:"#3A5070"}}>{dd}/{dt}</span>
              </div>
              <div style={{background:"#080C18",borderRadius:50,height:7}}>
                <div style={{height:"100%",width:`${p}%`,background:diffColor[d],borderRadius:50,transition:"width .4s"}}/>
              </div>
            </div>
          );
        })}
      </div>
      {/* By category */}
      <div style={{background:"#0A0F1E",border:"1px solid #1E2A40",borderRadius:12,padding:16}}>
        <div style={{fontSize:12,fontWeight:600,color:"#8090A8",marginBottom:12}}>By Category</div>
        {Object.entries(byCat).map(([cat,{done:cd,total:ct,color:cc}])=>{
          const p = ct ? Math.round(cd/ct*100) : 0;
          return (
            <div key={cat} style={{marginBottom:10}}>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
                <span style={{fontSize:10,color:"#8090A8"}}>{cat}</span>
                <span style={{fontSize:10,color:"#3A5070"}}>{cd}/{ct} {p===100?"✅":""}</span>
              </div>
              <div style={{background:"#080C18",borderRadius:50,height:6}}>
                <div style={{height:"100%",width:`${p}%`,background:cc||"#3A86FF",borderRadius:50,transition:"width .4s"}}/>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// MAIN APP
// ─────────────────────────────────────────────────────────────
export default function App() {
  const [user, setUser] = useState(null);
  const [tab, setTab] = useState(0);
  const [sec, setSec] = useState("DSA");
  const [catIdx, setCatIdx] = useState(0);
  const [qIdx, setQIdx] = useState(0);
  const [search, setSearch] = useState("");
  const [copied, setCopied] = useState(false);
  const [done, setDone] = useState({});         // { "title": true }
  const [notes, setNotes] = useState({});        // { "title": "text" }
  const [noteVal, setNoteVal] = useState("");
  const [noteSaved, setNoteSaved] = useState(false);
  const [noteCatIdx, setNoteCatIdx] = useState(0);
  const [noteItemIdx, setNoteItemIdx] = useState(0);
  const [loadingData, setLoadingData] = useState(true);

  // Load user data from storage
  useEffect(() => {
    if (!user) return;
    (async () => {
      setLoadingData(true);
      const d = await loadFromStorage(`done-${user}`, {});
      const n = await loadFromStorage(`notes-${user}`, {});
      setDone(d); setNotes(n); setLoadingData(false);
    })();
  }, [user]);

  // Sync noteVal when question changes
  const allCats = ALL_QUESTIONS.filter(c=>c.section===sec);
  const filteredCats = search.length<2 ? allCats : allCats.map(c=>({...c,items:c.items.filter(q=>q.title.toLowerCase().includes(search.toLowerCase())||q.usecase.toLowerCase().includes(search.toLowerCase()))})).filter(c=>c.items.length>0);
  const cat = filteredCats[catIdx]||filteredCats[0];
  const q = cat?(cat.items[qIdx]||cat.items[0]):null;
  const qKey = q ? `${sec}__${q.title}` : "";

  useEffect(() => { if (q) setNoteVal(notes[qKey]||""); }, [qKey]);

  const toggleDone = async () => {
    if (!q) return;
    const nd = { ...done, [qKey]: !done[qKey] };
    setDone(nd);
    await saveToStorage(`done-${user}`, nd);
  };
  const saveNote = async () => {
    if (!q) return;
    const nn = { ...notes, [qKey]: noteVal };
    setNotes(nn);
    await saveToStorage(`notes-${user}`, nn);
    setNoteSaved(true); setTimeout(()=>setNoteSaved(false),1600);
  };

  // Progress stats
  const totalQ = ALL_QUESTIONS.reduce((a,c)=>a+c.items.length,0);
  const doneCount = Object.values(done).filter(Boolean).length;
  const byDiff = {}; const byCat = {};
  ALL_QUESTIONS.forEach(cat=>{
    cat.items.forEach(item=>{
      const k = `${cat.section}__${item.title}`;
      const d = item.difficulty;
      if (!byDiff[d]) byDiff[d]={done:0,total:0};
      byDiff[d].total++;
      if (done[k]) byDiff[d].done++;
      if (!byCat[cat.category]) byCat[cat.category]={done:0,total:0,color:cat.color};
      byCat[cat.category].total++;
      if (done[k]) byCat[cat.category].done++;
    });
  });

  if (!user) return <LoginScreen onLogin={u=>{setUser(u);}}/>;
  if (loadingData) return <div style={{minHeight:"100vh",background:"#06080F",display:"flex",alignItems:"center",justifyContent:"center",color:"#3A5070",fontFamily:"monospace",fontSize:14}}>Loading your data...</div>;

  const pct = Math.round(doneCount/totalQ*100);

  return (
    <div style={{minHeight:"100vh",maxHeight:"100vh",background:"#06080F",fontFamily:"'Fira Code','Cascadia Code','Courier New',monospace",color:"#D0DCF0",display:"flex",flexDirection:"column",overflow:"hidden"}}>
      {/* ── HEADER ── */}
      <div style={{background:"#0A0F1E",borderBottom:"1px solid #161E32",padding:"10px 16px",display:"flex",alignItems:"center",gap:12,flexShrink:0}}>
        <div style={{width:34,height:34,borderRadius:8,background:"linear-gradient(135deg,#00D4AA,#3A86FF)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:16}}>⚙</div>
        <div>
          <div style={{fontSize:13,fontWeight:700,color:"#FFF"}}>DE Interview Prep 2026</div>
          <div style={{fontSize:9,color:"#2A4060",marginTop:1}}>{totalQ} Questions · DSA + SQL + Notes + Compiler</div>
        </div>
        {/* Progress pill */}
        <div style={{display:"flex",alignItems:"center",gap:8,marginLeft:8,background:"#080C18",border:"1px solid #1E2A40",borderRadius:20,padding:"4px 12px"}}>
          <div style={{width:80,height:6,background:"#1E2A40",borderRadius:3,overflow:"hidden"}}>
            <div style={{height:"100%",width:`${pct}%`,background:"linear-gradient(90deg,#00D4AA,#3A86FF)",borderRadius:3}}/>
          </div>
          <span style={{fontSize:10,color:"#00D4AA",fontWeight:700}}>{pct}%</span>
          <span style={{fontSize:9,color:"#2A4060"}}>{doneCount}/{totalQ}</span>
        </div>
        {/* Tabs */}
        <div style={{display:"flex",gap:4,marginLeft:"auto"}}>
          {TABS.map((t,i)=>(
            <button key={i} onClick={()=>setTab(i)} style={{
              padding:"5px 12px",borderRadius:6,fontSize:10,fontWeight:600,
              border:"1px solid",
              borderColor:tab===i?"#3A86FF":"#161E32",
              background:tab===i?"#3A86FF18":"transparent",
              color:tab===i?"#3A86FF":"#4A6080",
              cursor:"pointer",fontFamily:"inherit"
            }}>{t}</button>
          ))}
        </div>
        <div style={{display:"flex",alignItems:"center",gap:6,marginLeft:8,fontSize:10,color:"#3A5070"}}>
          👤 {user}
          <button onClick={()=>setUser(null)} style={{padding:"3px 8px",borderRadius:5,border:"1px solid #1E2A40",background:"transparent",color:"#3A5070",cursor:"pointer",fontSize:9,fontFamily:"inherit"}}>Logout</button>
        </div>
      </div>

      {/* ── BODY ── */}
      <div style={{flex:1,overflow:"hidden",display:"flex"}}>

        {/* ── TAB 0: QUESTIONS ── */}
        {tab===0 && (
          <>
            {/* Sidebar: Categories */}
            <div style={{width:172,background:"#07090E",borderRight:"1px solid #111828",overflowY:"auto",flexShrink:0}}>
              {/* Section switch */}
              <div style={{display:"flex",padding:"8px 6px",gap:4}}>
                {["DSA","SQL"].map(s=>(
                  <button key={s} onClick={()=>{setSec(s);setCatIdx(0);setQIdx(0);setSearch("");}} style={{
                    flex:1,padding:"4px 0",borderRadius:5,fontSize:10,fontWeight:700,
                    border:"1px solid",
                    borderColor:sec===s?(s==="DSA"?"#00D4AA":"#3A86FF"):"#161E32",
                    background:sec===s?(s==="DSA"?"#00D4AA18":"#3A86FF18"):"transparent",
                    color:sec===s?(s==="DSA"?"#00D4AA":"#3A86FF"):"#4A6080",
                    cursor:"pointer",fontFamily:"inherit"
                  }}>{s}</button>
                ))}
              </div>
              {/* Search */}
              <div style={{padding:"0 6px 6px"}}>
                <input value={search} onChange={e=>{setSearch(e.target.value);setCatIdx(0);setQIdx(0);}} placeholder="Search..." style={{width:"100%",background:"#0A0F1E",border:"1px solid #161E32",borderRadius:6,padding:"5px 8px",color:"#A0B8D0",fontSize:10,fontFamily:"inherit",outline:"none",boxSizing:"border-box"}}/>
              </div>
              {filteredCats.map((c,ci)=>(
                <button key={ci} onClick={()=>{setCatIdx(ci);setQIdx(0);}} style={{
                  width:"100%",textAlign:"left",padding:"7px 8px",
                  background:catIdx===ci?c.color+"12":"transparent",
                  border:"none",borderLeft:catIdx===ci?`3px solid ${c.color}`:"3px solid transparent",
                  cursor:"pointer",color:catIdx===ci?c.color:"#506880",
                  fontSize:10,fontFamily:"inherit",display:"flex",alignItems:"center",gap:5
                }}>
                  <span style={{fontSize:12}}>{c.emoji}</span>
                  <span style={{flex:1,lineHeight:1.3}}>{c.category}</span>
                  <span style={{fontSize:9,background:catIdx===ci?c.color+"25":"#101828",padding:"1px 4px",borderRadius:8,color:catIdx===ci?c.color:"#2A4060"}}>
                    {c.items.filter(it=>done[`${sec}__${it.title}`]).length}/{c.items.length}
                  </span>
                </button>
              ))}
            </div>

            {/* Question list */}
            <div style={{width:188,background:"#06080F",borderRight:"1px solid #111828",overflowY:"auto",flexShrink:0}}>
              <div style={{padding:"8px 8px 4px",fontSize:9,color:"#1E3050",letterSpacing:1.5,fontWeight:700,textTransform:"uppercase"}}>{cat?.category}</div>
              {cat?.items.map((item,qi)=>{
                const k=`${sec}__${item.title}`;
                return (
                  <button key={qi} onClick={()=>setQIdx(qi)} style={{
                    width:"100%",textAlign:"left",padding:"9px 10px",
                    background:qIdx===qi?"#0E1420":"transparent",
                    border:"none",cursor:"pointer",
                    borderBottom:"1px solid #0C1018",fontFamily:"inherit"
                  }}>
                    <div style={{display:"flex",alignItems:"flex-start",gap:5}}>
                      <span style={{fontSize:12,marginTop:1,flexShrink:0}}>{done[k]?"✅":"⬜"}</span>
                      <div style={{flex:1}}>
                        <div style={{fontSize:10,lineHeight:1.4,color:qIdx===qi?"#D8E8F8":"#6A88A8",fontWeight:qIdx===qi?600:400}}>{item.title}</div>
                        <span style={{display:"inline-block",marginTop:3,padding:"1px 6px",borderRadius:20,fontSize:8,fontWeight:700,background:diffColor[item.difficulty]+"20",color:diffColor[item.difficulty]}}>{item.difficulty}</span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Code + Notes panel */}
            {q && (
              <div style={{flex:1,overflowY:"auto",padding:16,display:"flex",flexDirection:"column",gap:12}}>
                {/* Header */}
                <div style={{background:"#0A0F1E",border:`1px solid ${cat.color}28`,borderRadius:9,padding:"12px 16px",borderTop:`3px solid ${cat.color}`,flexShrink:0}}>
                  <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:8}}>
                    <span style={{fontSize:18}}>{cat.emoji}</span>
                    <div style={{flex:1}}>
                      <div style={{fontSize:14,fontWeight:700,color:"#EAF3FF"}}>{q.title}</div>
                      <div style={{fontSize:9,color:"#3A5270",marginTop:1}}>{sec} · {cat.category}</div>
                    </div>
                    <span style={{padding:"3px 10px",borderRadius:20,fontSize:10,fontWeight:700,background:diffColor[q.difficulty]+"20",color:diffColor[q.difficulty],border:`1px solid ${diffColor[q.difficulty]}35`}}>{q.difficulty}</span>
                    <button onClick={toggleDone} style={{
                      padding:"6px 14px",borderRadius:8,border:"1px solid",
                      borderColor:done[qKey]?"#00D4AA":"#1E2A40",
                      background:done[qKey]?"#00D4AA18":"transparent",
                      color:done[qKey]?"#00D4AA":"#4A6080",
                      cursor:"pointer",fontSize:11,fontWeight:700,fontFamily:"inherit"
                    }}>{done[qKey]?"✅ Done":"Mark Done"}</button>
                  </div>
                  <div style={{display:"flex",alignItems:"flex-start",gap:7,padding:"6px 10px",background:"#06080F",borderRadius:6,border:"1px solid #111828"}}>
                    <span style={{fontSize:11}}>💼</span>
                    <span style={{fontSize:10,color:"#6A8898",lineHeight:1.6}}><span style={{color:"#2A4060"}}>Use Case: </span>{q.usecase}</span>
                  </div>
                </div>

                {/* Code block */}
                <div style={{background:"#080C18",border:"1px solid #111828",borderRadius:9,overflow:"hidden",flexShrink:0}}>
                  <div style={{display:"flex",alignItems:"center",padding:"7px 12px",background:"#0B1020",borderBottom:"1px solid #111828"}}>
                    <div style={{display:"flex",gap:4}}>{["#FF5F56","#FFBD2E","#27C93F"].map((c,i)=><div key={i} style={{width:8,height:8,borderRadius:"50%",background:c}}/>)}</div>
                    <div style={{marginLeft:10,fontSize:9,color:"#2A4060"}}>{sec==="SQL"?"query.sql":"solution.py"}</div>
                    <button onClick={()=>{navigator.clipboard.writeText(q.code);setCopied(true);setTimeout(()=>setCopied(false),1800);}} style={{marginLeft:"auto",padding:"2px 9px",borderRadius:4,background:copied?"#00D4AA15":"#0E1828",border:`1px solid ${copied?"#00D4AA":"#182030"}`,color:copied?"#00D4AA":"#3A5070",fontSize:9,cursor:"pointer",fontFamily:"inherit",fontWeight:600}}>
                      {copied?"✓ Copied!":"Copy"}
                    </button>
                  </div>
                  <pre style={{padding:"12px 14px",margin:0,fontSize:11,lineHeight:1.85,color:"#A8C0D8",overflowX:"auto",whiteSpace:"pre"}}>
                    {q.code.split('\n').map((line,i)=>(
                      <div key={i} style={{display:"flex"}}>
                        <span style={{color:"#181E2E",marginRight:10,userSelect:"none",minWidth:20,textAlign:"right",fontSize:9}}>{i+1}</span>
                        <span dangerouslySetInnerHTML={{__html:highlight(line,sec==="SQL")}}/>
                      </div>
                    ))}
                  </pre>
                </div>

                {/* Personal notes */}
                <div style={{background:"#0A0F1E",border:"1px solid #1E2A40",borderRadius:9,padding:14,flexShrink:0}}>
                  <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:8}}>
                    <div style={{fontSize:11,fontWeight:600,color:"#8090A8"}}>📒 My Notes for this question</div>
                    <button onClick={saveNote} style={{padding:"4px 12px",borderRadius:6,border:"1px solid",borderColor:noteSaved?"#00D4AA":"#1E2A40",background:noteSaved?"#00D4AA18":"transparent",color:noteSaved?"#00D4AA":"#4A6080",fontSize:10,cursor:"pointer",fontFamily:"inherit",fontWeight:600}}>
                      {noteSaved?"✓ Saved!":"Save Note"}
                    </button>
                  </div>
                  <textarea
                    value={noteVal}
                    onChange={e=>setNoteVal(e.target.value)}
                    placeholder="Write your notes, approach, edge cases, time complexity..."
                    style={{width:"100%",height:90,background:"#06080F",border:"1px solid #161E32",borderRadius:7,padding:"10px 12px",color:"#A0B8D0",fontSize:11,fontFamily:"inherit",lineHeight:1.6,resize:"vertical",outline:"none",boxSizing:"border-box"}}
                  />
                </div>

                {/* Nav */}
                <div style={{display:"flex",alignItems:"center",gap:8,flexShrink:0}}>
                  <button onClick={()=>{if(qIdx>0)setQIdx(q=>q-1);else if(catIdx>0){setCatIdx(c=>c-1);setQIdx(filteredCats[catIdx-1].items.length-1);}}} style={{padding:"6px 12px",borderRadius:6,border:"1px solid #111828",background:"#0A0F1E",color:"#4A6280",cursor:"pointer",fontSize:10,fontFamily:"inherit"}}>← Prev</button>
                  <div style={{flex:1,display:"flex",justifyContent:"center",gap:3,flexWrap:"wrap"}}>
                    {cat.items.map((_,qi)=>(
                      <div key={qi} onClick={()=>setQIdx(qi)} style={{width:qi===qIdx?14:6,height:6,borderRadius:3,background:qi===qIdx?cat.color:"#161E32",cursor:"pointer",transition:"all .2s"}}/>
                    ))}
                  </div>
                  <span style={{fontSize:9,color:"#2A4060"}}>{qIdx+1}/{cat.items.length}</span>
                  <button onClick={()=>{if(qIdx<cat.items.length-1)setQIdx(q=>q+1);else if(catIdx<filteredCats.length-1){setCatIdx(c=>c+1);setQIdx(0);}}} style={{padding:"6px 12px",borderRadius:6,border:"1px solid #111828",background:"#0A0F1E",color:"#4A6280",cursor:"pointer",fontSize:10,fontFamily:"inherit"}}>Next →</button>
                </div>
              </div>
            )}
          </>
        )}

        {/* ── TAB 1: DE NOTES ── */}
        {tab===1 && (
          <>
            <div style={{width:200,background:"#07090E",borderRight:"1px solid #111828",overflowY:"auto",flexShrink:0}}>
              <div style={{padding:"8px 8px 4px",fontSize:9,color:"#1E3050",letterSpacing:1.5,fontWeight:700,textTransform:"uppercase"}}>DE Knowledge Base</div>
              {DE_NOTES.map((cat,ci)=>(
                <button key={ci} onClick={()=>{setNoteCatIdx(ci);setNoteItemIdx(0);}} style={{
                  width:"100%",textAlign:"left",padding:"8px 9px",
                  background:noteCatIdx===ci?cat.color+"12":"transparent",
                  border:"none",borderLeft:noteCatIdx===ci?`3px solid ${cat.color}`:"3px solid transparent",
                  cursor:"pointer",color:noteCatIdx===ci?cat.color:"#506880",
                  fontSize:10,fontFamily:"inherit",display:"flex",alignItems:"center",gap:6
                }}>
                  <span style={{fontSize:13}}>{cat.emoji}</span>
                  <span style={{lineHeight:1.3}}>{cat.category}</span>
                </button>
              ))}
            </div>
            <div style={{width:200,background:"#06080F",borderRight:"1px solid #111828",overflowY:"auto",flexShrink:0}}>
              <div style={{padding:"8px 8px 4px",fontSize:9,color:"#1E3050",letterSpacing:1.5,fontWeight:700,textTransform:"uppercase"}}>{DE_NOTES[noteCatIdx]?.category}</div>
              {DE_NOTES[noteCatIdx]?.notes.map((n,ni)=>(
                <button key={ni} onClick={()=>setNoteItemIdx(ni)} style={{
                  width:"100%",textAlign:"left",padding:"10px 10px",
                  background:noteItemIdx===ni?"#0E1420":"transparent",
                  border:"none",borderBottom:"1px solid #0C1018",cursor:"pointer",fontFamily:"inherit"
                }}>
                  <div style={{fontSize:10,color:noteItemIdx===ni?"#D8E8F8":"#6A88A8",fontWeight:noteItemIdx===ni?600:400,lineHeight:1.3}}>{n.title}</div>
                </button>
              ))}
            </div>
            <div style={{flex:1,overflowY:"auto",padding:20}}>
              {DE_NOTES[noteCatIdx]?.notes[noteItemIdx] && (() => {
                const n = DE_NOTES[noteCatIdx].notes[noteItemIdx];
                const cat = DE_NOTES[noteCatIdx];
                return (
                  <div>
                    <div style={{background:"#0A0F1E",border:`1px solid ${cat.color}28`,borderRadius:9,padding:"14px 18px",borderTop:`3px solid ${cat.color}`,marginBottom:16}}>
                      <div style={{fontSize:14,fontWeight:700,color:"#EAF3FF",marginBottom:4}}>{n.title}</div>
                      <div style={{fontSize:9,color:"#3A5270"}}>{cat.emoji} {cat.category}</div>
                    </div>
                    <div style={{background:"#080C18",border:"1px solid #111828",borderRadius:9,padding:"16px 18px"}}>
                      <pre style={{margin:0,fontSize:11.5,lineHeight:1.9,color:"#A8C0D8",whiteSpace:"pre-wrap",wordBreak:"break-word",fontFamily:"'Fira Code',monospace"}}>
                        {n.content}
                      </pre>
                    </div>
                  </div>
                );
              })()}
            </div>
          </>
        )}

        {/* ── TAB 2: COMPILER ── */}
        {tab===2 && (
          <div style={{flex:1,overflow:"hidden"}}>
            <PythonCompiler />
          </div>
        )}

        {/* ── TAB 3: PROGRESS ── */}
        {tab===3 && (
          <div style={{flex:1,overflow:"hidden"}}>
            <ProgressView done={doneCount} total={totalQ} byDiff={byDiff} byCat={byCat}/>
          </div>
        )}
      </div>

    </div>
  );
}
