// 垂直切片占位场景。只用于验证链路，不是正式剧情。
// 正式第 I 环的内容在链路跑通后替换。

=== ch01_scarcity ===
# chapter: 稀缺
# title: 三扇门

你站在三扇门前面。走廊尽头没有窗。

* [推开左边的门]
    ~ chosen = "left"
    -> left_door
* [推开中间的门]
    ~ chosen = "middle"
    -> middle_door
* [推开右边的门]
    ~ chosen = "right"
    -> right_door

=== left_door ===
门后是一条走廊，比刚才那条更窄。
-> ending

=== middle_door ===
门后是一片空地，空地上什么也没有。
-> ending

=== right_door ===
门后是另一扇门。
-> ending

=== ending ===
你回头看了一眼。

{chosen == "left": 左边那扇门已经关上了。}
{chosen == "middle": 中间那扇门已经关上了。}
{chosen == "right": 右边那扇门已经关上了。}

-> END
