/**
id：比赛ID
no：比赛序号、后面4位数代表01战区01局、其中后面2位的01-04代表8强赛ABCD、05-06代表4强赛、07代表季军赛、08代表冠军赛最前面数字代表第几次大比赛，例如：70101代表第7次世界赛第1战区八强赛A
AInfo：代表A/左边选手、其中name：选手名称、zhanli：战力、hero：选手英雄池其中是英雄id
BInfo：代表B/右边选手、其中name：选手名称、zhanli：战力、hero：选手英雄池其中是英雄id
shengfuList：对局胜负详情：1:左边胜利/右边失败、2:左边失败/右边胜利、0:无效·对局
 */
export const shijiesaiData = [
    {
        "id": 1,
        "no": 70101,
        "AInfo": {
            "name": "31-官洪江",
            "zhanli": 5,
            "hero": [
                22,
                2,
                30,
                39
            ]
        },
        "BInfo": {
            "name": "27-罗昊",
            "zhanli": 8,
            "hero": [
                3,
                40,
                37,
                22
            ]
        },
        "shengfuList": [
            2,
            0,
            2,
            1,
            2,
            0
        ]
    },
    {
        "id": 2,
        "no": 70102,
        "AInfo": {
            "name": "31萌新",
            "zhanli": 5,
            "hero": [
                2,
                22,
                30,
                39
            ]
        },
        "BInfo": {
            "name": "11桐人",
            "zhanli": 7,
            "hero": [
                2,
                30,
                22,
                6
            ]
        },
        "shengfuList": [
            2,
            2,
            2,
            0,
            1,
            2
        ]
    },
    {
        "id": 3,
        "no": 70103,
        "AInfo": {
            "name": "19孙",
            "zhanli": 8,
            "hero": [
                5,
                13,
                41,
                30
            ]
        },
        "BInfo": {
            "name": "12蛮族信仰已灭",
            "zhanli": 7,
            "hero": [
                6,
                13,
                20,
                22
            ]
        },
        "shengfuList": [
            1,
            1,
            1,
            1,
            2,
            2,
            2,
            2,
            2
        ]
    },
    {
        "id": 4,
        "no": 70104,
        "AInfo": {
            "name": "3Luffy",
            "zhanli": 5,
            "hero": [
                2,
                22,
                9,
                37
            ]
        },
        "BInfo": {
            "name": "狗宁",
            "zhanli": 9,
            "hero": [
                7,
                33,
                4,
                5
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 5,
        "no": 70105,
        "AInfo": {
            "name": "27-罗浩",
            "zhanli": 8,
            "hero": [
                3,
                40,
                37,
                22
            ]
        },
        "BInfo": {
            "name": "11-桐人",
            "zhanli": 7,
            "hero": [
                2,
                30,
                22,
                6
            ]
        },
        "shengfuList": [
            2,
            1,
            1,
            1,
            2,
            2,
            2,
            1,
            2
        ]
    },
    {
        "id": 6,
        "no": 70106,
        "AInfo": {
            "name": "12-蛮族信仰已灭",
            "zhanli": 8,
            "hero": [
                6,
                13,
                20,
                22
            ]
        },
        "BInfo": {
            "name": "26-狗宁",
            "zhanli": 9,
            "hero": [
                7,
                33,
                4,
                5
            ]
        },
        "shengfuList": [
            0,
            2,
            0,
            2,
            0,
            0,
            0
        ]
    },
    {
        "id": 7,
        "no": 70107,
        "AInfo": {
            "name": "27-罗浩",
            "zhanli": 8,
            "hero": [
                3,
                40,
                37,
                22
            ]
        },
        "BInfo": {
            "name": "12-蛮族信仰已灭",
            "zhanli": 8,
            "hero": [
                6,
                13,
                20,
                22
            ]
        },
        "shengfuList": [
            1,
            2,
            2,
            1,
            1,
            2,
            2,
            1,
            1
        ]
    },
    {
        "id": 8,
        "no": 70108,
        "AInfo": {
            "name": "11-桐人",
            "zhanli": 7,
            "hero": [
                2,
                30,
                22,
                6
            ]
        },
        "BInfo": {
            "name": "26-狗宁",
            "zhanli": 9,
            "hero": [
                7,
                33,
                4,
                5
            ]
        },
        "shengfuList": [
            1,
            2,
            2,
            2,
            1,
            2,
            2
        ]
    },
    {
        "id": 9,
        "no": 70201,
        "AInfo": {
            "name": "34神经蛙",
            "zhanli": 6,
            "hero": [
                13,
                22,
                6,
                37
            ]
        },
        "BInfo": {
            "name": "43不如氪金",
            "zhanli": 6,
            "hero": [
                7,
                5,
                41,
                4
            ]
        },
        "shengfuList": [
            1,
            2,
            1,
            2,
            2,
            2,
            1,
            2
        ]
    },
    {
        "id": 10,
        "no": 70202,
        "AInfo": {
            "name": "43-力哥",
            "zhanli": 7,
            "hero": [
                3,
                29,
                40,
                34
            ]
        },
        "BInfo": {
            "name": "58-略懂",
            "zhanli": 8,
            "hero": [
                37,
                32,
                12,
                17
            ]
        },
        "shengfuList": [
            2,
            0,
            2,
            2,
            2
        ]
    },
    {
        "id": 11,
        "no": 70203,
        "AInfo": {
            "name": "49冬神下水道",
            "zhanli": 8,
            "hero": [
                4,
                7,
                33,
                17
            ]
        },
        "BInfo": {
            "name": "41异界-淘金者",
            "zhanli": 9,
            "hero": [
                38,
                4,
                5,
                41
            ]
        },
        "shengfuList": [
            0,
            2,
            2,
            0,
            1,
            0,
            2
        ]
    },
    {
        "id": 12,
        "no": 70204,
        "AInfo": {
            "name": "50-游戏小助手5",
            "zhanli": 8,
            "hero": [
                5,
                3,
                11,
                41
            ]
        },
        "BInfo": {
            "name": "62-。。。",
            "zhanli": 7,
            "hero": [
                13,
                22,
                6,
                30
            ]
        },
        "shengfuList": [
            1,
            1,
            1,
            2,
            1,
            1
        ]
    },
    {
        "id": 13,
        "no": 70205,
        "AInfo": {
            "name": "43-*甲",
            "zhanli": 7,
            "hero": [
                7,
                5,
                41,
                4
            ]
        },
        "BInfo": {
            "name": "58-略懂",
            "zhanli": 7,
            "hero": [
                37,
                32,
                12,
                17
            ]
        },
        "shengfuList": [
            2,
            2,
            1,
            1,
            2,
            1,
            1,
            1
        ]
    },
    {
        "id": 14,
        "no": 70206,
        "AInfo": {
            "name": "41-fat",
            "zhanli": 8,
            "hero": [
                38,
                4,
                5,
                41
            ]
        },
        "BInfo": {
            "name": "50-游戏小助手5",
            "zhanli": 7,
            "hero": [
                5,
                3,
                11,
                41
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 15,
        "no": 70207,
        "AInfo": {
            "name": "58-略懂",
            "zhanli": 7,
            "hero": [
                37,
                32,
                12,
                17
            ]
        },
        "BInfo": {
            "name": "50-游戏小助手5",
            "zhanli": 7,
            "hero": [
                5,
                3,
                11,
                41
            ]
        },
        "shengfuList": [
            1,
            2,
            1,
            1,
            2,
            2,
            2,
            2
        ]
    },
    {
        "id": 16,
        "no": 70208,
        "AInfo": {
            "name": "43-不如氪金",
            "zhanli": 7,
            "hero": [
                7,
                5,
                41,
                4
            ]
        },
        "BInfo": {
            "name": "41-fat",
            "zhanli": 8,
            "hero": [
                38,
                4,
                5,
                41
            ]
        },
        "shengfuList": [
            1,
            2,
            2,
            1,
            2,
            2,
            2
        ]
    },
    {
        "id": 17,
        "no": 70301,
        "AInfo": {
            "name": "69桌一塑业",
            "zhanli": 9,
            "hero": [
                5,
                4,
                13,
                6
            ]
        },
        "BInfo": {
            "name": "65向罗超",
            "zhanli": 4,
            "hero": [
                9,
                36,
                34,
                25
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 18,
        "no": 70302,
        "AInfo": {
            "name": "83行云流水",
            "zhanli": 9,
            "hero": [
                35,
                4,
                7,
                33
            ]
        },
        "BInfo": {
            "name": "75Luo",
            "zhanli": 7,
            "hero": [
                22,
                9,
                13,
                6
            ]
        },
        "shengfuList": [
            0,
            2,
            2,
            1,
            0,
            1,
            2
        ]
    },
    {
        "id": 19,
        "no": 70303,
        "AInfo": {
            "name": "68污鸭",
            "zhanli": 6,
            "hero": [
                40,
                30,
                22,
                37
            ]
        },
        "BInfo": {
            "name": "91李果",
            "zhanli": 9,
            "hero": [
                22,
                13,
                37,
                6
            ]
        },
        "shengfuList": [
            1,
            2,
            1,
            2,
            2,
            2,
            2
        ]
    },
    {
        "id": 20,
        "no": 70304,
        "AInfo": {
            "name": "69伴宫星自",
            "zhanli": 9,
            "hero": [
                4,
                5,
                13,
                6
            ]
        },
        "BInfo": {
            "name": "65徐梁",
            "zhanli": 6,
            "hero": [
                4,
                33,
                23,
                35
            ]
        },
        "shengfuList": [
            1,
            0,
            0,
            2,
            2,
            0,
            0
        ]
    },
    {
        "id": 21,
        "no": 70305,
        "AInfo": {
            "name": "69 桌一塑业",
            "zhanli": 9,
            "hero": [
                5,
                4,
                13,
                6
            ]
        },
        "BInfo": {
            "name": "75 Luo",
            "zhanli": 7,
            "hero": [
                22,
                9,
                13,
                6
            ]
        },
        "shengfuList": [
            2,
            1,
            2,
            2,
            1,
            2,
            2
        ]
    },
    {
        "id": 22,
        "no": 70306,
        "AInfo": {
            "name": "91 李果",
            "zhanli": 9,
            "hero": [
                22,
                13,
                37,
                6
            ]
        },
        "BInfo": {
            "name": "69 伴宫星自",
            "zhanli": 9,
            "hero": [
                4,
                5,
                13,
                6
            ]
        },
        "shengfuList": [
            1,
            2,
            1,
            2,
            2,
            1,
            2,
            1,
            1
        ]
    },
    {
        "id": 23,
        "no": 70307,
        "AInfo": {
            "name": "69 卓一塑业",
            "zhanli": 9,
            "hero": [
                5,
                4,
                13,
                6
            ]
        },
        "BInfo": {
            "name": "69 伴宫星自",
            "zhanli": 9,
            "hero": [
                4,
                5,
                13,
                6
            ]
        },
        "shengfuList": [
            1,
            1,
            2,
            2,
            2,
            1,
            1,
            1
        ]
    },
    {
        "id": 24,
        "no": 70308,
        "AInfo": {
            "name": "75 Luo",
            "zhanli": 7,
            "hero": [
                22,
                9,
                13,
                6
            ]
        },
        "BInfo": {
            "name": "91 李果",
            "zhanli": 9,
            "hero": [
                22,
                13,
                37,
                6
            ]
        },
        "shengfuList": [
            1,
            1,
            1,
            2,
            2,
            2,
            2,
            2
        ]
    },
    {
        "id": 25,
        "no": 70401,
        "AInfo": {
            "name": "119我裂开了",
            "zhanli": 2,
            "hero": [
                22,
                2,
                37,
                30
            ]
        },
        "BInfo": {
            "name": "110老黄瓜",
            "zhanli": 8,
            "hero": [
                3,
                34,
                22,
                2
            ]
        },
        "shengfuList": [
            2,
            2,
            0,
            0,
            1,
            2
        ]
    },
    {
        "id": 26,
        "no": 70402,
        "AInfo": {
            "name": "119 逆光",
            "zhanli": 7,
            "hero": [
                13,
                6,
                5,
                22
            ]
        },
        "BInfo": {
            "name": "108 圣西罗",
            "zhanli": 6,
            "hero": [
                3,
                12,
                34,
                36
            ]
        },
        "shengfuList": [
            2,
            1,
            1,
            2,
            1,
            1,
            2,
            1
        ]
    },
    {
        "id": 27,
        "no": 70403,
        "AInfo": {
            "name": "117不过须臾",
            "zhanli": 8,
            "hero": [
                3,
                25,
                34,
                16
            ]
        },
        "BInfo": {
            "name": "110风间猫",
            "zhanli": 7,
            "hero": [
                3,
                34,
                6,
                22
            ]
        },
        "shengfuList": [
            2,
            2,
            2,
            2,
            1,
            1,
            2
        ]
    },
    {
        "id": 28,
        "no": 70404,
        "AInfo": {
            "name": "105浅忆",
            "zhanli": 5,
            "hero": [
                12,
                1,
                13,
                20
            ]
        },
        "BInfo": {
            "name": "119 蛋袍暴君",
            "zhanli": 5,
            "hero": [
                3,
                34,
                29,
                36
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 29,
        "no": 70405,
        "AInfo": {
            "name": "110服 九亿少女的梦",
            "zhanli": 9,
            "hero": [
                3,
                34,
                22,
                2
            ]
        },
        "BInfo": {
            "name": "119服 逆光 逐",
            "zhanli": 9,
            "hero": [
                13,
                6,
                5,
                22
            ]
        },
        "shengfuList": [
            1,
            1,
            1,
            1,
            2,
            2,
            2,
            1
        ]
    },
    {
        "id": 30,
        "no": 70406,
        "AInfo": {
            "name": "110 风间猫",
            "zhanli": 9,
            "hero": [
                3,
                34,
                6,
                22
            ]
        },
        "BInfo": {
            "name": "105 帝国之拳",
            "zhanli": 6,
            "hero": [
                12,
                1,
                13,
                20
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            1,
            0,
            0
        ]
    },
    {
        "id": 31,
        "no": 70407,
        "AInfo": {
            "name": "119 逆光",
            "zhanli": 7,
            "hero": [
                13,
                6,
                5,
                22
            ]
        },
        "BInfo": {
            "name": "105 圣母之拳",
            "zhanli": 5,
            "hero": [
                12,
                1,
                13,
                20
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            2,
            0,
            0,
            0,
            1
        ]
    },
    {
        "id": 32,
        "no": 70408,
        "AInfo": {
            "name": "110 老黄瓜",
            "zhanli": 8,
            "hero": [
                3,
                34,
                22,
                2
            ]
        },
        "BInfo": {
            "name": "110风间猫",
            "zhanli": 7,
            "hero": [
                3,
                34,
                6,
                22
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 33,
        "no": 70501,
        "AInfo": {
            "name": "KB",
            "zhanli": 8,
            "hero": [
                3,
                34,
                36,
                12
            ]
        },
        "BInfo": {
            "name": "段",
            "zhanli": 9,
            "hero": [
                4,
                7,
                5,
                3
            ]
        },
        "shengfuList": [
            2,
            0,
            0,
            0,
            2
        ]
    },
    {
        "id": 34,
        "no": 70502,
        "AInfo": {
            "name": "木轩",
            "zhanli": 5,
            "hero": [
                34,
                9,
                36,
                29
            ]
        },
        "BInfo": {
            "name": "开飞机的贝塔",
            "zhanli": 4,
            "hero": [
                38,
                29,
                40,
                36
            ]
        },
        "shengfuList": [
            2,
            0,
            2,
            2,
            2,
            0,
            2
        ]
    },
    {
        "id": 35,
        "no": 70503,
        "AInfo": {
            "name": "大核桃",
            "zhanli": 7,
            "hero": [
                22,
                37,
                3,
                32
            ]
        },
        "BInfo": {
            "name": "No1.Mr",
            "zhanli": 6,
            "hero": [
                16,
                24,
                2,
                3
            ]
        },
        "shengfuList": [
            2,
            1,
            1,
            1,
            2,
            2,
            1,
            1
        ]
    },
    {
        "id": 36,
        "no": 70504,
        "AInfo": {
            "name": "WZ",
            "zhanli": 8,
            "hero": [
                9,
                13,
                6,
                22
            ]
        },
        "BInfo": {
            "name": "#",
            "zhanli": 6,
            "hero": [
                5,
                1,
                19,
                13
            ]
        },
        "shengfuList": [
            0,
            1,
            0,
            1,
            0
        ]
    },
    {
        "id": 37,
        "no": 70505,
        "AInfo": {
            "name": "157-段",
            "zhanli": 9,
            "hero": [
                4,
                7,
                5,
                3
            ]
        },
        "BInfo": {
            "name": "150-开飞机的贝塔",
            "zhanli": 4,
            "hero": [
                38,
                29,
                40,
                36
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 38,
        "no": 70506,
        "AInfo": {
            "name": "148-大核桃",
            "zhanli": 7,
            "hero": [
                22,
                37,
                3,
                32
            ]
        },
        "BInfo": {
            "name": "129-旧城之下",
            "zhanli": 8,
            "hero": [
                9,
                13,
                6,
                22
            ]
        },
        "shengfuList": [
            2,
            2,
            0,
            1,
            2,
            1,
            0
        ]
    },
    {
        "id": 39,
        "no": 70507,
        "AInfo": {
            "name": "150-开飞机的贝塔",
            "zhanli": 4,
            "hero": [
                38,
                29,
                40,
                36
            ]
        },
        "BInfo": {
            "name": "148-大核桃",
            "zhanli": 7,
            "hero": [
                22,
                37,
                3,
                32
            ]
        },
        "shengfuList": [
            2,
            0,
            0,
            0,
            1,
            0
        ]
    },
    {
        "id": 40,
        "no": 70508,
        "AInfo": {
            "name": "157-段",
            "zhanli": 9,
            "hero": [
                4,
                7,
                5,
                3
            ]
        },
        "BInfo": {
            "name": "129-旧城之下",
            "zhanli": 8,
            "hero": [
                9,
                13,
                6,
                22
            ]
        },
        "shengfuList": [
            2,
            2,
            1,
            2,
            1,
            2,
            1,
            2
        ]
    },
    {
        "id": 41,
        "no": 70601,
        "AInfo": {
            "name": "166 顾圆",
            "zhanli": 6,
            "hero": [
                13,
                6,
                22,
                39
            ]
        },
        "BInfo": {
            "name": "191 理解力",
            "zhanli": 6,
            "hero": [
                6,
                13,
                22,
                37
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            1
        ]
    },
    {
        "id": 42,
        "no": 70602,
        "AInfo": {
            "name": "165 郑桌华",
            "zhanli": 5,
            "hero": [
                9,
                22,
                2,
                34
            ]
        },
        "BInfo": {
            "name": "171 Lawren",
            "zhanli": 6,
            "hero": [
                11,
                5,
                1,
                19
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 43,
        "no": 70603,
        "AInfo": {
            "name": "184 吾魂因士",
            "zhanli": 5,
            "hero": [
                38,
                29,
                36,
                34
            ]
        },
        "BInfo": {
            "name": "170 阿源",
            "zhanli": 9,
            "hero": [
                4,
                7,
                5,
                3
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 44,
        "no": 70604,
        "AInfo": {
            "name": "166 阿白",
            "zhanli": 7,
            "hero": [
                36,
                2,
                10,
                9
            ]
        },
        "BInfo": {
            "name": "190 神秘人物",
            "zhanli": 6,
            "hero": [
                6,
                13,
                22,
                37
            ]
        },
        "shengfuList": [
            1,
            1,
            2,
            1,
            1,
            1
        ]
    },
    {
        "id": 45,
        "no": 70605,
        "AInfo": {
            "name": "166-顾圆（水貂兔",
            "zhanli": 6,
            "hero": [
                13,
                6,
                22,
                39
            ]
        },
        "BInfo": {
            "name": "171-Lawren",
            "zhanli": 6,
            "hero": [
                11,
                5,
                1,
                19
            ]
        },
        "shengfuList": [
            1,
            1,
            2,
            1,
            2,
            1,
            1
        ]
    },
    {
        "id": 46,
        "no": 70606,
        "AInfo": {
            "name": "170-阿源",
            "zhanli": 9,
            "hero": [
                4,
                7,
                5,
                3
            ]
        },
        "BInfo": {
            "name": "166-阿白",
            "zhanli": 7,
            "hero": [
                36,
                2,
                10,
                9
            ]
        },
        "shengfuList": [
            1,
            2,
            1,
            1,
            2,
            1,
            2,
            1
        ]
    },
    {
        "id": 47,
        "no": 70607,
        "AInfo": {
            "name": "171-劳伦斯·Q",
            "zhanli": 6,
            "hero": [
                11,
                5,
                1,
                19
            ]
        },
        "BInfo": {
            "name": "166-阿白",
            "zhanli": 7,
            "hero": [
                36,
                2,
                10,
                9
            ]
        },
        "shengfuList": [
            2,
            1,
            2,
            2,
            2,
            1,
            2
        ]
    },
    {
        "id": 48,
        "no": 70608,
        "AInfo": {
            "name": "166-顾圆（貂兔",
            "zhanli": 6,
            "hero": [
                13,
                6,
                22,
                39
            ]
        },
        "BInfo": {
            "name": "170-阿源",
            "zhanli": 9,
            "hero": [
                4,
                7,
                5,
                3
            ]
        },
        "shengfuList": [
            2,
            2,
            1,
            1,
            2,
            2,
            2
        ]
    },
    {
        "id": 49,
        "no": 70701,
        "AInfo": {
            "name": "泡泡跑的快",
            "zhanli": 5,
            "hero": [
                16,
                11,
                17,
                3
            ]
        },
        "BInfo": {
            "name": "袁俊",
            "zhanli": 7,
            "hero": [
                22,
                30,
                2,
                37
            ]
        },
        "shengfuList": [
            2,
            2,
            2,
            1,
            2,
            1,
            2
        ]
    },
    {
        "id": 50,
        "no": 70702,
        "AInfo": {
            "name": "胡学超",
            "zhanli": 7,
            "hero": [
                3,
                39,
                34,
                36
            ]
        },
        "BInfo": {
            "name": "杀破猪",
            "zhanli": 7,
            "hero": [
                2,
                22,
                37,
                30
            ]
        },
        "shengfuList": [
            1,
            1,
            2,
            2,
            1,
            1,
            1
        ]
    },
    {
        "id": 51,
        "no": 70703,
        "AInfo": {
            "name": "镇魂 CSI",
            "zhanli": 9,
            "hero": [
                3,
                11,
                36,
                25
            ]
        },
        "BInfo": {
            "name": "电量不足",
            "zhanli": 9,
            "hero": [
                3,
                11,
                5,
                41
            ]
        },
        "shengfuList": [
            2,
            2,
            2,
            2,
            2
        ]
    },
    {
        "id": 52,
        "no": 70704,
        "AInfo": {
            "name": "黑耀",
            "zhanli": 6,
            "hero": [
                22,
                2,
                37,
                6
            ]
        },
        "BInfo": {
            "name": "HY",
            "zhanli": 6,
            "hero": [
                16,
                7,
                27,
                17
            ]
        },
        "shengfuList": [
            1,
            2,
            1,
            1,
            1,
            1
        ]
    },
    {
        "id": 53,
        "no": 70705,
        "AInfo": {
            "name": "204-袁骏",
            "zhanli": 6,
            "hero": [
                22,
                30,
                2,
                37
            ]
        },
        "BInfo": {
            "name": "212-胡学超-*",
            "zhanli": 7,
            "hero": [
                3,
                29,
                34,
                36
            ]
        },
        "shengfuList": [
            2,
            1,
            1,
            2,
            2,
            2,
            2
        ]
    },
    {
        "id": 54,
        "no": 70706,
        "AInfo": {
            "name": "206-电量不足",
            "zhanli": 8,
            "hero": [
                3,
                11,
                5,
                41
            ]
        },
        "BInfo": {
            "name": "200-黑耀",
            "zhanli": 6,
            "hero": [
                22,
                2,
                37,
                6
            ]
        },
        "shengfuList": [
            2,
            1,
            1,
            0,
            1,
            1
        ]
    },
    {
        "id": 55,
        "no": 70707,
        "AInfo": {
            "name": "204 袁骏",
            "zhanli": 5,
            "hero": [
                22,
                30,
                2,
                37
            ]
        },
        "BInfo": {
            "name": "200 黑耀",
            "zhanli": 5,
            "hero": [
                22,
                2,
                37,
                6
            ]
        },
        "shengfuList": [
            2,
            1,
            1,
            0,
            2,
            2,
            1,
            0
        ]
    },
    {
        "id": 56,
        "no": 70708,
        "AInfo": {
            "name": "212 胡学超",
            "zhanli": 6,
            "hero": [
                3,
                29,
                34,
                36
            ]
        },
        "BInfo": {
            "name": "206 电量不足",
            "zhanli": 8,
            "hero": [
                3,
                11,
                5,
                41
            ]
        },
        "shengfuList": [
            2,
            2,
            2,
            2,
            2
        ]
    },
    {
        "id": 57,
        "no": 70801,
        "AInfo": {
            "name": "234 乱舞夜樱",
            "zhanli": 8,
            "hero": [
                5,
                11,
                3,
                41
            ]
        },
        "BInfo": {
            "name": "255 X.A.Y",
            "zhanli": 6,
            "hero": [
                37,
                3,
                22,
                2
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 58,
        "no": 70802,
        "AInfo": {
            "name": "232 不是我鸭",
            "zhanli": 5,
            "hero": [
                22,
                2,
                37,
                6
            ]
        },
        "BInfo": {
            "name": "235 飚",
            "zhanli": 5,
            "hero": [
                34,
                3,
                40,
                36
            ]
        },
        "shengfuList": [
            2,
            1,
            1,
            0,
            1,
            2,
            1
        ]
    },
    {
        "id": 59,
        "no": 70803,
        "AInfo": {
            "name": "232 三火",
            "zhanli": 4,
            "hero": [
                22,
                2,
                37,
                30
            ]
        },
        "BInfo": {
            "name": "234 律师",
            "zhanli": 9,
            "hero": [
                4,
                7,
                3,
                5
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 60,
        "no": 70804,
        "AInfo": {
            "name": "232 33doin",
            "zhanli": 4,
            "hero": [
                15,
                25,
                14,
                34
            ]
        },
        "BInfo": {
            "name": "253 余月",
            "zhanli": 6,
            "hero": [
                5,
                41,
                1,
                13
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 61,
        "no": 70805,
        "AInfo": {
            "name": "230 乱舞夜樱",
            "zhanli": 8,
            "hero": [
                5,
                11,
                4,
                41
            ]
        },
        "BInfo": {
            "name": "不是我鸭",
            "zhanli": 4,
            "hero": [
                22,
                2,
                37,
                6
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 62,
        "no": 70806,
        "AInfo": {
            "name": "234 律师",
            "zhanli": 9,
            "hero": [
                4,
                7,
                3,
                5
            ]
        },
        "BInfo": {
            "name": "253 余月",
            "zhanli": 6,
            "hero": [
                5,
                41,
                1,
                13
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 63,
        "no": 70807,
        "AInfo": {
            "name": "232 不是我鸭",
            "zhanli": 5,
            "hero": [
                22,
                2,
                37,
                6
            ]
        },
        "BInfo": {
            "name": "253 余月",
            "zhanli": 6,
            "hero": [
                5,
                41,
                1,
                13
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 64,
        "no": 70808,
        "AInfo": {
            "name": "230 乱舞夜樱",
            "zhanli": 8,
            "hero": [
                5,
                11,
                3,
                41
            ]
        },
        "BInfo": {
            "name": "234 律师",
            "zhanli": 9,
            "hero": [
                4,
                7,
                3,
                5
            ]
        },
        "shengfuList": [
            1,
            2,
            2,
            1,
            1,
            1,
            2,
            2,
            0
        ]
    },
    {
        "id": 65,
        "no": 70901,
        "AInfo": {
            "name": "262 陈炜鹏",
            "zhanli": 6,
            "hero": [
                3,
                29,
                34,
                36
            ]
        },
        "BInfo": {
            "name": "281 太阳出来了",
            "zhanli": 6,
            "hero": [
                3,
                5,
                41,
                1
            ]
        },
        "shengfuList": [
            1,
            2,
            0,
            0,
            1,
            2,
            0
        ]
    },
    {
        "id": 66,
        "no": 70902,
        "AInfo": {
            "name": "263 RE",
            "zhanli": 4,
            "hero": [
                2,
                22,
                6,
                37
            ]
        },
        "BInfo": {
            "name": "283 予晓",
            "zhanli": 5,
            "hero": [
                5,
                41,
                13,
                1
            ]
        },
        "shengfuList": [
            2,
            1,
            1,
            1,
            1,
            1
        ]
    },
    {
        "id": 67,
        "no": 70903,
        "AInfo": {
            "name": "257 北熙辰",
            "zhanli": 3,
            "hero": [
                22,
                37,
                2,
                3
            ]
        },
        "BInfo": {
            "name": "265 阿源",
            "zhanli": 9,
            "hero": [
                3,
                6,
                37,
                32
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 68,
        "no": 70904,
        "AInfo": {
            "name": "257 魔翼影刻",
            "zhanli": 5,
            "hero": [
                1,
                12,
                37,
                32
            ]
        },
        "BInfo": {
            "name": "神1487101394",
            "zhanli": 5,
            "hero": [
                1,
                5,
                41,
                13
            ]
        },
        "shengfuList": [
            1,
            2,
            0,
            2,
            2,
            2
        ]
    },
    {
        "id": 69,
        "no": 70905,
        "AInfo": {
            "name": "281 太阳出来了",
            "zhanli": 6,
            "hero": [
                3,
                5,
                41,
                1
            ]
        },
        "BInfo": {
            "name": "263 RE.",
            "zhanli": 4,
            "hero": [
                2,
                22,
                6,
                37
            ]
        },
        "shengfuList": [
            1,
            0,
            0,
            0,
            2,
            0
        ]
    },
    {
        "id": 70,
        "no": 70906,
        "AInfo": {
            "name": "265 阿源",
            "zhanli": 9,
            "hero": [
                3,
                6,
                37,
                32
            ]
        },
        "BInfo": {
            "name": " 281 神1487101394",
            "zhanli": 5,
            "hero": [
                1,
                5,
                41,
                13
            ]
        },
        "shengfuList": [
            2,
            0,
            0,
            0,
            1,
            0
        ]
    },
    {
        "id": 71,
        "no": 70907,
        "AInfo": {
            "name": "263 RE.",
            "zhanli": 4,
            "hero": [
                2,
                22,
                6,
                37
            ]
        },
        "BInfo": {
            "name": "281 神1487101394",
            "zhanli": 5,
            "hero": [
                1,
                5,
                41,
                13
            ]
        },
        "shengfuList": [
            1,
            1,
            0,
            0,
            2,
            2,
            0
        ]
    },
    {
        "id": 72,
        "no": 70908,
        "AInfo": {
            "name": "281 太阳出来了",
            "zhanli": 6,
            "hero": [
                3,
                5,
                41,
                1
            ]
        },
        "BInfo": {
            "name": "265 阿源",
            "zhanli": 9,
            "hero": [
                3,
                6,
                37,
                32
            ]
        },
        "shengfuList": [
            0,
            1,
            2,
            0,
            0,
            2
        ]
    },
    {
        "id": 73,
        "no": 71001,
        "AInfo": {
            "name": "292 舒适圈",
            "zhanli": 7,
            "hero": [
                4,
                35,
                7,
                33
            ]
        },
        "BInfo": {
            "name": "318 hy",
            "zhanli": 5,
            "hero": [
                3,
                34,
                29,
                36
            ]
        },
        "shengfuList": [
            1,
            0,
            0,
            0,
            2,
            0
        ]
    },
    {
        "id": 74,
        "no": 71002,
        "AInfo": {
            "name": "311 大黑鱼",
            "zhanli": 5,
            "hero": [
                2,
                39,
                22,
                30
            ]
        },
        "BInfo": {
            "name": "303 徐yang",
            "zhanli": 4,
            "hero": [
                3,
                34,
                40,
                36
            ]
        },
        "shengfuList": [
            0,
            1,
            0,
            0,
            0
        ]
    },
    {
        "id": 75,
        "no": 71003,
        "AInfo": {
            "name": "310 晨晨",
            "zhanli": 5,
            "hero": [
                5,
                41,
                13,
                1
            ]
        },
        "BInfo": {
            "name": "298 H......",
            "zhanli": 5,
            "hero": [
                2,
                22,
                6,
                39
            ]
        },
        "shengfuList": [
            1,
            2,
            2,
            0,
            2,
            1,
            2
        ]
    },
    {
        "id": 76,
        "no": 71004,
        "AInfo": {
            "name": "296 听故事的人",
            "zhanli": 5,
            "hero": [
                22,
                37,
                32,
                3
            ]
        },
        "BInfo": {
            "name": "318 糯米糍糍",
            "zhanli": 7,
            "hero": [
                13,
                6,
                5,
                4
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            1,
            0,
            0
        ]
    },
    {
        "id": 77,
        "no": 71005,
        "AInfo": {
            "name": "292 舒适圈",
            "zhanli": 7,
            "hero": [
                4,
                35,
                7,
                33
            ]
        },
        "BInfo": {
            "name": "311 大黑鱼",
            "zhanli": 5,
            "hero": [
                2,
                39,
                22,
                30
            ]
        },
        "shengfuList": [
            2,
            0,
            1,
            1,
            1,
            0
        ]
    },
    {
        "id": 78,
        "no": 71006,
        "AInfo": {
            "name": "298 H...",
            "zhanli": 5,
            "hero": [
                2,
                22,
                6,
                39
            ]
        },
        "BInfo": {
            "name": "318 糯米糍糍",
            "zhanli": 7,
            "hero": [
                13,
                6,
                5,
                4
            ]
        },
        "shengfuList": [
            1,
            2,
            1,
            1,
            2,
            2,
            1,
            1
        ]
    },
    {
        "id": 79,
        "no": 71007,
        "AInfo": {
            "name": "311 大黑鱼",
            "zhanli": 5,
            "hero": [
                2,
                39,
                22,
                30
            ]
        },
        "BInfo": {
            "name": "318 糯米糍糍",
            "zhanli": 7,
            "hero": [
                13,
                6,
                5,
                4
            ]
        },
        "shengfuList": [
            2,
            0,
            1,
            1,
            2,
            0,
            1,
            1,
            1
        ]
    },
    {
        "id": 80,
        "no": 71008,
        "AInfo": {
            "name": "292 舒适圈",
            "zhanli": 7,
            "hero": [
                4,
                35,
                7,
                33
            ]
        },
        "BInfo": {
            "name": "298 H......",
            "zhanli": 5,
            "hero": [
                2,
                22,
                6,
                39
            ]
        },
        "shengfuList": [
            2,
            2,
            2,
            1,
            1,
            1,
            1,
            2,
            1
        ]
    },
    {
        "id": 81,
        "no": 71101,
        "AInfo": {
            "name": "321 没心没肺不累",
            "zhanli": 5,
            "hero": [
                32,
                22,
                37,
                39
            ]
        },
        "BInfo": {
            "name": "346 巴基大神",
            "zhanli": 4,
            "hero": [
                28,
                22,
                39,
                37
            ]
        },
        "shengfuList": [
            0,
            0,
            1,
            0,
            0
        ]
    },
    {
        "id": 82,
        "no": 71102,
        "AInfo": {
            "name": "337 Luo",
            "zhanli": 7,
            "hero": [
                11,
                5,
                4,
                41
            ]
        },
        "BInfo": {
            "name": "350 蓝爵",
            "zhanli": 3,
            "hero": [
                2,
                22,
                6,
                37
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 83,
        "no": 71103,
        "AInfo": {
            "name": "333 Tong",
            "zhanli": 4,
            "hero": [
                22,
                2,
                30,
                39
            ]
        },
        "BInfo": {
            "name": "336 药膳粥",
            "zhanli": 8,
            "hero": [
                5,
                41,
                3,
                11
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 84,
        "no": 71104,
        "AInfo": {
            "name": "337 小趴菜",
            "zhanli": 6,
            "hero": [
                38,
                4,
                29,
                41
            ]
        },
        "BInfo": {
            "name": "349 游乐园",
            "zhanli": 5,
            "hero": [
                5,
                4,
                41,
                11
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 85,
        "no": 71105,
        "AInfo": {
            "name": "321 没心没肺不累",
            "zhanli": 5,
            "hero": [
                32,
                22,
                37,
                39
            ]
        },
        "BInfo": {
            "name": "337 Luo",
            "zhanli": 7,
            "hero": [
                11,
                5,
                4,
                41
            ]
        },
        "shengfuList": [
            2,
            1,
            2,
            2,
            1,
            2,
            2
        ]
    },
    {
        "id": 86,
        "no": 71106,
        "AInfo": {
            "name": "336 药膳粥",
            "zhanli": 8,
            "hero": [
                5,
                41,
                3,
                11
            ]
        },
        "BInfo": {
            "name": "337 小扒菜",
            "zhanli": 6,
            "hero": [
                38,
                4,
                29,
                41
            ]
        },
        "shengfuList": [
            1,
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 87,
        "no": 71107,
        "AInfo": {
            "name": "321-没心没肺不累",
            "zhanli": 5,
            "hero": [
                32,
                22,
                37,
                39
            ]
        },
        "BInfo": {
            "name": "336-药膳粥",
            "zhanli": 8,
            "hero": [
                5,
                41,
                3,
                11
            ]
        },
        "shengfuList": [
            2,
            2,
            2,
            2,
            1,
            1,
            2
        ]
    },
    {
        "id": 88,
        "no": 71108,
        "AInfo": {
            "name": "337-Luo",
            "zhanli": 7,
            "hero": [
                11,
                5,
                4,
                41
            ]
        },
        "BInfo": {
            "name": "337-小扒菜",
            "zhanli": 6,
            "hero": [
                38,
                4,
                29,
                41
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 89,
        "no": 71201,
        "AInfo": {
            "name": "354 Sky",
            "zhanli": 6,
            "hero": [
                11,
                5,
                41,
                1
            ]
        },
        "BInfo": {
            "name": "363 猎魂",
            "zhanli": 5,
            "hero": [
                5,
                41,
                15,
                21
            ]
        },
        "shengfuList": [
            1,
            0,
            0,
            0,
            2
        ]
    },
    {
        "id": 90,
        "no": 71202,
        "AInfo": {
            "name": "354 自信",
            "zhanli": 5,
            "hero": [
                2,
                22,
                37,
                6
            ]
        },
        "BInfo": {
            "name": "353 善鹤",
            "zhanli": 4,
            "hero": [
                22,
                2,
                37,
                30
            ]
        },
        "shengfuList": [
            1,
            2,
            1,
            0,
            1,
            2,
            1,
            1
        ]
    },
    {
        "id": 91,
        "no": 71203,
        "AInfo": {
            "name": "353 善鹤",
            "zhanli": 7,
            "hero": [
                11,
                3,
                29,
                12
            ]
        },
        "BInfo": {
            "name": "354 柴腾凯",
            "zhanli": 7,
            "hero": [
                5,
                11,
                1,
                41
            ]
        },
        "shengfuList": [
            1,
            1,
            2,
            2,
            1,
            1,
            1
        ]
    },
    {
        "id": 92,
        "no": 71204,
        "AInfo": {
            "name": "354 无语到没话说",
            "zhanli": 7,
            "hero": [
                5,
                41,
                11,
                4
            ]
        },
        "BInfo": {
            "name": "363 带给人们幸福",
            "zhanli": 5,
            "hero": [
                22,
                2,
                5,
                41
            ]
        },
        "shengfuList": [
            0,
            0,
            1,
            0,
            0
        ]
    },
    {
        "id": 93,
        "no": 71205,
        "AInfo": {
            "name": "354-Sky",
            "zhanli": 6,
            "hero": [
                11,
                5,
                41,
                1
            ]
        },
        "BInfo": {
            "name": "354-洎信",
            "zhanli": 5,
            "hero": [
                2,
                22,
                37,
                6
            ]
        },
        "shengfuList": [
            1,
            1,
            1,
            1,
            2,
            2,
            1
        ]
    },
    {
        "id": 94,
        "no": 71206,
        "AInfo": {
            "name": "353 善霭",
            "zhanli": 6,
            "hero": [
                11,
                3,
                29,
                12
            ]
        },
        "BInfo": {
            "name": "354 无语到没话说",
            "zhanli": 8,
            "hero": [
                5,
                41,
                11,
                4
            ]
        },
        "shengfuList": [
            2,
            2,
            1,
            1,
            2,
            2,
            1,
            2
        ]
    },
    {
        "id": 95,
        "no": 71207,
        "AInfo": {
            "name": "354-洎信",
            "zhanli": 5,
            "hero": [
                2,
                22,
                37,
                6
            ]
        },
        "BInfo": {
            "name": "353-善霭",
            "zhanli": 6,
            "hero": [
                11,
                3,
                29,
                12
            ]
        },
        "shengfuList": [
            2,
            1,
            2,
            1,
            2,
            2,
            2
        ]
    },
    {
        "id": 96,
        "no": 71208,
        "AInfo": {
            "name": "354 Sky",
            "zhanli": 6,
            "hero": [
                11,
                5,
                41,
                1
            ]
        },
        "BInfo": {
            "name": "354-无语到没话说",
            "zhanli": 8,
            "hero": [
                5,
                41,
                11,
                4
            ]
        },
        "shengfuList": [
            2,
            1,
            2,
            2,
            2,
            2
        ]
    },
    {
        "id": 97,
        "no": 71301,
        "AInfo": {
            "name": "385 巴斯光年",
            "zhanli": 5,
            "hero": [
                41,
                15,
                5,
                8
            ]
        },
        "BInfo": {
            "name": "397 别灰我烙融",
            "zhanli": 7,
            "hero": [
                28,
                11,
                4,
                39
            ]
        },
        "shengfuList": [
            0,
            0,
            1,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 98,
        "no": 71302,
        "AInfo": {
            "name": "393 漫漫长*会",
            "zhanli": 3,
            "hero": [
                33,
                9,
                10,
                42
            ]
        },
        "BInfo": {
            "name": "393一轮明月",
            "zhanli": 8,
            "hero": [
                3,
                29,
                40,
                34
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 99,
        "no": 71303,
        "AInfo": {
            "name": "406 何稀泥",
            "zhanli": 6,
            "hero": [
                22,
                39,
                40,
                30
            ]
        },
        "BInfo": {
            "name": "398 一只奶黄包",
            "zhanli": 6,
            "hero": [
                34,
                29,
                3,
                40
            ]
        },
        "shengfuList": [
            2,
            1,
            2,
            1,
            1,
            1,
            2,
            1
        ]
    },
    {
        "id": 100,
        "no": 71304,
        "AInfo": {
            "name": "385 微笑",
            "zhanli": 7,
            "hero": [
                5,
                41,
                11,
                38
            ]
        },
        "BInfo": {
            "name": "413 淮南冯诗诗",
            "zhanli": 6,
            "hero": [
                5,
                41,
                11,
                1
            ]
        },
        "shengfuList": [
            0,
            0,
            2,
            2,
            0,
            0,
            2,
            1
        ]
    },
    {
        "id": 101,
        "no": 71305,
        "AInfo": {
            "name": "397-独眼king",
            "zhanli": 7,
            "hero": [
                28,
                11,
                4,
                39
            ]
        },
        "BInfo": {
            "name": "393-一轮明月",
            "zhanli": 8,
            "hero": [
                3,
                29,
                40,
                34
            ]
        },
        "shengfuList": [
            1,
            1,
            2,
            1,
            1,
            2,
            1
        ]
    },
    {
        "id": 102,
        "no": 71306,
        "AInfo": {
            "name": "406-何稀泥",
            "zhanli": 6,
            "hero": [
                22,
                39,
                40,
                30
            ]
        },
        "BInfo": {
            "name": "385-微笑",
            "zhanli": 7,
            "hero": [
                5,
                41,
                11,
                38
            ]
        },
        "shengfuList": [
            2,
            2,
            1,
            1,
            2,
            1,
            1,
            2,
            2
        ]
    },
    {
        "id": 103,
        "no": 71307,
        "AInfo": {
            "name": "393-一轮明月",
            "zhanli": 8,
            "hero": [
                3,
                22,
                40,
                34
            ]
        },
        "BInfo": {
            "name": "406-何稀泥",
            "zhanli": 6,
            "hero": [
                22,
                39,
                40,
                30
            ]
        },
        "shengfuList": [
            1,
            1,
            1,
            1,
            1
        ]
    },
    {
        "id": 104,
        "no": 71308,
        "AInfo": {
            "name": "397-独眼king",
            "zhanli": 7,
            "hero": [
                28,
                11,
                4,
                39
            ]
        },
        "BInfo": {
            "name": "385-微笑",
            "zhanli": 7,
            "hero": [
                5,
                41,
                11,
                38
            ]
        },
        "shengfuList": [
            2,
            1,
            1,
            1,
            2,
            1,
            1
        ]
    },
    {
        "id": 105,
        "no": 71401,
        "AInfo": {
            "name": "418 恶势力",
            "zhanli": 8,
            "hero": [
                4,
                3,
                11,
                29
            ]
        },
        "BInfo": {
            "name": "441 邱阳",
            "zhanli": 5,
            "hero": [
                5,
                41,
                4,
                11
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 106,
        "no": 71402,
        "AInfo": {
            "name": "436 苏幕",
            "zhanli": 3,
            "hero": [
                18,
                33,
                14,
                31
            ]
        },
        "BInfo": {
            "name": "419 小杜",
            "zhanli": 3,
            "hero": [
                4,
                35,
                18,
                7
            ]
        },
        "shengfuList": [
            1,
            0,
            1,
            2,
            1,
            0,
            2,
            2
        ]
    },
    {
        "id": 107,
        "no": 71403,
        "AInfo": {
            "name": "417 神经蛙",
            "zhanli": 6,
            "hero": [
                5,
                4,
                41,
                1
            ]
        },
        "BInfo": {
            "name": "417 何文",
            "zhanli": 5,
            "hero": [
                22,
                2,
                6,
                37
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 108,
        "no": 71404,
        "AInfo": {
            "name": "418 想要猫爬架",
            "zhanli": 8,
            "hero": [
                4,
                5,
                41,
                1
            ]
        },
        "BInfo": {
            "name": "417 建峰",
            "zhanli": 5,
            "hero": [
                25,
                3,
                36,
                34
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 109,
        "no": 71405,
        "AInfo": {
            "name": "418-恶势力",
            "zhanli": 8,
            "hero": [
                4,
                3,
                11,
                29
            ]
        },
        "BInfo": {
            "name": "419-小杜",
            "zhanli": 3,
            "hero": [
                4,
                35,
                18,
                7
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 110,
        "no": 71406,
        "AInfo": {
            "name": "417-神经蛙",
            "zhanli": 6,
            "hero": [
                5,
                4,
                41,
                1
            ]
        },
        "BInfo": {
            "name": "418-想要猫爬架",
            "zhanli": 8,
            "hero": [
                4,
                5,
                41,
                1
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 111,
        "no": 71407,
        "AInfo": {
            "name": "418-恶势力",
            "zhanli": 8,
            "hero": [
                4,
                3,
                11,
                29
            ]
        },
        "BInfo": {
            "name": "417-神经蛙",
            "zhanli": 6,
            "hero": [
                5,
                4,
                41,
                1
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 112,
        "no": 71408,
        "AInfo": {
            "name": "419-小杜",
            "zhanli": 3,
            "hero": [
                4,
                35,
                18,
                7
            ]
        },
        "BInfo": {
            "name": "418-想要猫爬架",
            "zhanli": 8,
            "hero": [
                4,
                5,
                41,
                1
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 113,
        "no": 71501,
        "AInfo": {
            "name": "449 最爱童萝烧",
            "zhanli": 6,
            "hero": [
                4,
                5,
                41,
                11
            ]
        },
        "BInfo": {
            "name": "452 Chains",
            "zhanli": 2,
            "hero": [
                29,
                9,
                40,
                36
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 114,
        "no": 71502,
        "AInfo": {
            "name": "468 9527",
            "zhanli": 6,
            "hero": [
                5,
                41,
                38,
                11
            ]
        },
        "BInfo": {
            "name": "458 入眼",
            "zhanli": 6,
            "hero": [
                5,
                41,
                4,
                11
            ]
        },
        "shengfuList": [
            2,
            1,
            2,
            1,
            2,
            2,
            1,
            1,
            2
        ]
    },
    {
        "id": 115,
        "no": 71503,
        "AInfo": {
            "name": "469 艾雅卧趣",
            "zhanli": 3,
            "hero": [
                40,
                6,
                30,
                22
            ]
        },
        "BInfo": {
            "name": "458 佳佳大魔王",
            "zhanli": 5,
            "hero": [
                2,
                22,
                6,
                39
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 116,
        "no": 71504,
        "AInfo": {
            "name": "449 974577",
            "zhanli": 4,
            "hero": [
                36,
                9,
                34,
                29
            ]
        },
        "BInfo": {
            "name": "猪突猛进",
            "zhanli": 3,
            "hero": [
                3,
                34,
                40,
                36
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 117,
        "no": 71505,
        "AInfo": {
            "name": "449 最爱童萝烧",
            "zhanli": 5,
            "hero": [
                4,
                5,
                41,
                11
            ]
        },
        "BInfo": {
            "name": "458 入眼",
            "zhanli": 6,
            "hero": [
                5,
                41,
                4,
                11
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 118,
        "no": 71506,
        "AInfo": {
            "name": "458 佳佳大魔王",
            "zhanli": 5,
            "hero": [
                2,
                22,
                6,
                39
            ]
        },
        "BInfo": {
            "name": "449 974577",
            "zhanli": 3,
            "hero": [
                36,
                9,
                34,
                29
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 119,
        "no": 71507,
        "AInfo": {
            "name": "449-最爱童萝烧",
            "zhanli": 5,
            "hero": [
                4,
                5,
                41,
                11
            ]
        },
        "BInfo": {
            "name": "449-974577",
            "zhanli": 3,
            "hero": [
                36,
                9,
                34,
                29
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 120,
        "no": 71508,
        "AInfo": {
            "name": "458-入眼",
            "zhanli": 6,
            "hero": [
                5,
                41,
                4,
                11
            ]
        },
        "BInfo": {
            "name": "458-佳佳大魔王",
            "zhanli": 5,
            "hero": [
                2,
                22,
                6,
                39
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 121,
        "no": 80101,
        "AInfo": {
            "name": "31-杭州有人帮",
            "zhanli": 9,
            "hero": [
                3,
                34,
                36,
                25
            ]
        },
        "BInfo": {
            "name": "11-桐人",
            "zhanli": 5,
            "hero": [
                30,
                2,
                6,
                22
            ]
        },
        "shengfuList": [
            2,
            2,
            1,
            2,
            2,
            2
        ]
    },
    {
        "id": 122,
        "no": 80102,
        "AInfo": {
            "name": "19-孙",
            "zhanli": 8,
            "hero": [
                5,
                13,
                30,
                41
            ]
        },
        "BInfo": {
            "name": "27-热血战歌",
            "zhanli": 8,
            "hero": [
                3,
                40,
                34,
                36
            ]
        },
        "shengfuList": [
            2,
            1,
            2,
            1,
            2,
            1,
            1,
            2,
            1
        ]
    },
    {
        "id": 123,
        "no": 80103,
        "AInfo": {
            "name": "22-塔罗会愚者",
            "zhanli": 6,
            "hero": [
                7,
                22,
                30,
                40
            ]
        },
        "BInfo": {
            "name": "12-菜菜小白猫",
            "zhanli": 8,
            "hero": [
                2,
                12,
                37,
                22
            ]
        },
        "shengfuList": [
            0,
            2,
            2,
            2,
            0
        ]
    },
    {
        "id": 124,
        "no": 80104,
        "AInfo": {
            "name": "3-Luffy",
            "zhanli": 6,
            "hero": [
                2,
                22,
                9,
                37
            ]
        },
        "BInfo": {
            "name": "12-QQ牛力",
            "zhanli": 6,
            "hero": [
                33,
                4,
                38,
                35
            ]
        },
        "shengfuList": [
            1,
            2,
            1,
            2,
            1,
            2,
            2,
            1,
            2
        ]
    },
    {
        "id": 125,
        "no": 80105,
        "AInfo": {
            "name": "11-桐人",
            "zhanli": 8,
            "hero": [
                30,
                2,
                6,
                22
            ]
        },
        "BInfo": {
            "name": "19-孙",
            "zhanli": 8,
            "hero": [
                5,
                13,
                30,
                41
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 126,
        "no": 80106,
        "AInfo": {
            "name": "12-菜菜小白猫",
            "zhanli": 8,
            "hero": [
                2,
                12,
                37,
                22
            ]
        },
        "BInfo": {
            "name": "12-QQ牛力",
            "zhanli": 5,
            "hero": [
                33,
                4,
                38,
                35
            ]
        },
        "shengfuList": [
            0,
            2,
            0,
            2,
            0,
            1,
            0
        ]
    },
    {
        "id": 127,
        "no": 80107,
        "AInfo": {
            "name": "19-孙",
            "zhanli": 8,
            "hero": [
                5,
                13,
                30,
                41
            ]
        },
        "BInfo": {
            "name": "12-QQ牛力",
            "zhanli": 5,
            "hero": [
                33,
                4,
                38,
                35
            ]
        },
        "shengfuList": [
            0,
            1,
            0,
            1,
            0
        ]
    },
    {
        "id": 128,
        "no": 80108,
        "AInfo": {
            "name": "11-桐人",
            "zhanli": 8,
            "hero": [
                30,
                2,
                6,
                22
            ]
        },
        "BInfo": {
            "name": "12-菜菜小白猫",
            "zhanli": 8,
            "hero": [
                2,
                12,
                37,
                22
            ]
        },
        "shengfuList": [
            1,
            2,
            2,
            2,
            1,
            1,
            1,
            1
        ]
    },
    {
        "id": 129,
        "no": 80201,
        "AInfo": {
            "name": "34-神经蛙",
            "zhanli": 6,
            "hero": [
                13,
                22,
                6,
                37
            ]
        },
        "BInfo": {
            "name": "43-不如氪金",
            "zhanli": 8,
            "hero": [
                7,
                5,
                4,
                41
            ]
        },
        "shengfuList": [
            2,
            2,
            1,
            2,
            2,
            2
        ]
    },
    {
        "id": 130,
        "no": 80202,
        "AInfo": {
            "name": "49-冬神下水道",
            "zhanli": 8,
            "hero": [
                33,
                4,
                7,
                17
            ]
        },
        "BInfo": {
            "name": "43-BUG之拳",
            "zhanli": 7,
            "hero": [
                4,
                5,
                19,
                1
            ]
        },
        "shengfuList": [
            1,
            2,
            0,
            0,
            1,
            0,
            0,
            0
        ]
    },
    {
        "id": 131,
        "no": 80203,
        "AInfo": {
            "name": "50-氪金真怨种",
            "zhanli": 8,
            "hero": [
                11,
                3,
                5,
                41
            ]
        },
        "BInfo": {
            "name": "41-fat",
            "zhanli": 9,
            "hero": [
                4,
                38,
                5,
                41
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 132,
        "no": 80204,
        "AInfo": {
            "name": "52-兵兵",
            "zhanli": 5,
            "hero": [
                2,
                22,
                9,
                24
            ]
        },
        "BInfo": {
            "name": "58-略懂",
            "zhanli": 6,
            "hero": [
                32,
                4,
                17,
                7
            ]
        },
        "shengfuList": [
            2,
            1,
            0,
            0,
            2,
            1,
            0
        ]
    },
    {
        "id": 133,
        "no": 80205,
        "AInfo": {
            "name": "43-不如氪金",
            "zhanli": 8,
            "hero": [
                7,
                5,
                4,
                41
            ]
        },
        "BInfo": {
            "name": "43-BUG之拳",
            "zhanli": 7,
            "hero": [
                4,
                5,
                19,
                1
            ]
        },
        "shengfuList": [
            2,
            1,
            2,
            2,
            2,
            2
        ]
    },
    {
        "id": 134,
        "no": 80206,
        "AInfo": {
            "name": "41-fat",
            "zhanli": 9,
            "hero": [
                4,
                38,
                5,
                41
            ]
        },
        "BInfo": {
            "name": "58-略懂",
            "zhanli": 8,
            "hero": [
                32,
                4,
                17,
                7
            ]
        },
        "shengfuList": [
            1,
            1,
            1,
            2,
            1,
            1
        ]
    },
    {
        "id": 135,
        "no": 80207,
        "AInfo": {
            "name": "43-不如氪金",
            "zhanli": 8,
            "hero": [
                7,
                5,
                4,
                41
            ]
        },
        "BInfo": {
            "name": "58-略懂",
            "zhanli": 8,
            "hero": [
                32,
                4,
                17,
                7
            ]
        },
        "shengfuList": [
            2,
            1,
            1,
            2,
            1,
            2,
            1,
            2,
            1
        ]
    },
    {
        "id": 136,
        "no": 80208,
        "AInfo": {
            "name": "43-BUG之拳",
            "zhanli": 7,
            "hero": [
                4,
                5,
                19,
                1
            ]
        },
        "BInfo": {
            "name": "41-fat",
            "zhanli": 9,
            "hero": [
                4,
                38,
                5,
                41
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 137,
        "no": 80301,
        "AInfo": {
            "name": "69-卓一塑业",
            "zhanli": 8,
            "hero": [
                13,
                4,
                5,
                6
            ]
        },
        "BInfo": {
            "name": "96-嘿嘿嘿",
            "zhanli": 7,
            "hero": [
                9,
                34,
                36,
                40
            ]
        },
        "shengfuList": [
            1,
            1,
            0,
            1,
            1
        ]
    },
    {
        "id": 138,
        "no": 80302,
        "AInfo": {
            "name": "83-行云流水",
            "zhanli": 9,
            "hero": [
                4,
                7,
                35,
                33
            ]
        },
        "BInfo": {
            "name": "75-Luo",
            "zhanli": 8,
            "hero": [
                13,
                22,
                9,
                6
            ]
        },
        "shengfuList": [
            1,
            1,
            1,
            2,
            1,
            1
        ]
    },
    {
        "id": 139,
        "no": 80303,
        "AInfo": {
            "name": "68-污鸭",
            "zhanli": 8,
            "hero": [
                22,
                40,
                30,
                37
            ]
        },
        "BInfo": {
            "name": "75-倪",
            "zhanli": 8,
            "hero": [
                40,
                3,
                34,
                36
            ]
        },
        "shengfuList": [
            1,
            2,
            1,
            1,
            1,
            0
        ]
    },
    {
        "id": 140,
        "no": 80304,
        "AInfo": {
            "name": "69-伴宫星自",
            "zhanli": 9,
            "hero": [
                5,
                4,
                13,
                7
            ]
        },
        "BInfo": {
            "name": "95-熠熠生辉",
            "zhanli": 7,
            "hero": [
                22,
                2,
                30,
                37
            ]
        },
        "shengfuList": [
            1,
            1,
            2,
            2,
            1,
            1,
            1
        ]
    },
    {
        "id": 141,
        "no": 80305,
        "AInfo": {
            "name": "69-卓一塑业",
            "zhanli": 8,
            "hero": [
                13,
                4,
                5,
                6
            ]
        },
        "BInfo": {
            "name": "83-行云流水",
            "zhanli": 9,
            "hero": [
                4,
                7,
                35,
                33
            ]
        },
        "shengfuList": [
            2,
            1,
            1,
            1,
            2,
            2,
            1,
            1
        ]
    },
    {
        "id": 142,
        "no": 80306,
        "AInfo": {
            "name": "68-污鸭",
            "zhanli": 8,
            "hero": [
                22,
                40,
                30,
                37
            ]
        },
        "BInfo": {
            "name": "69-伴宫星自",
            "zhanli": 9,
            "hero": [
                5,
                4,
                13,
                7
            ]
        },
        "shengfuList": [
            1,
            2,
            2,
            2,
            2,
            2
        ]
    },
    {
        "id": 143,
        "no": 80307,
        "AInfo": {
            "name": "83-行云流水",
            "zhanli": 9,
            "hero": [
                4,
                7,
                35,
                33
            ]
        },
        "BInfo": {
            "name": "68-污鸭",
            "zhanli": 8,
            "hero": [
                22,
                40,
                30,
                37
            ]
        },
        "shengfuList": [
            0,
            1,
            2,
            1,
            0,
            2,
            1
        ]
    },
    {
        "id": 144,
        "no": 80308,
        "AInfo": {
            "name": "69-卓一塑业",
            "zhanli": 8,
            "hero": [
                13,
                4,
                5,
                6
            ]
        },
        "BInfo": {
            "name": "69-伴宫星自",
            "zhanli": 9,
            "hero": [
                5,
                4,
                13,
                7
            ]
        },
        "shengfuList": [
            2,
            2,
            2,
            1,
            2,
            1,
            1,
            2
        ]
    },
    {
        "id": 145,
        "no": 80401,
        "AInfo": {
            "name": "117-不过须臾",
            "zhanli": 8,
            "hero": [
                3,
                25,
                20,
                36
            ]
        },
        "BInfo": {
            "name": "110-Z.W",
            "zhanli": 8,
            "hero": [
                3,
                2,
                34,
                22
            ]
        },
        "shengfuList": [
            1,
            1,
            1,
            1,
            2,
            2,
            1
        ]
    },
    {
        "id": 146,
        "no": 80402,
        "AInfo": {
            "name": "119-逆光 逐",
            "zhanli": 7,
            "hero": [
                13,
                6,
                5,
                22
            ]
        },
        "BInfo": {
            "name": "119-我裂开了",
            "zhanli": 4,
            "hero": [
                22,
                2,
                37,
                30
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            2,
            2,
            0,
            0
        ]
    },
    {
        "id": 147,
        "no": 80403,
        "AInfo": {
            "name": "108-San Si",
            "zhanli": 7,
            "hero": [
                3,
                36,
                12,
                34
            ]
        },
        "BInfo": {
            "name": "118-吾命不由天",
            "zhanli": 8,
            "hero": [
                17,
                11,
                3,
                16
            ]
        },
        "shengfuList": [
            1,
            2,
            1,
            1,
            1,
            2,
            2,
            2,
            2
        ]
    },
    {
        "id": 148,
        "no": 80404,
        "AInfo": {
            "name": "99-肉山大魔王",
            "zhanli": 6,
            "hero": [
                3,
                34,
                32,
                22
            ]
        },
        "BInfo": {
            "name": "110-九亿少女的梦",
            "zhanli": 8,
            "hero": [
                3,
                22,
                2,
                34
            ]
        },
        "shengfuList": [
            2,
            2,
            2,
            0,
            2
        ]
    },
    {
        "id": 149,
        "no": 80405,
        "AInfo": {
            "name": "117-不过须臾",
            "zhanli": 8,
            "hero": [
                3,
                25,
                20,
                36
            ]
        },
        "BInfo": {
            "name": "119-逆光 逐",
            "zhanli": 7,
            "hero": [
                13,
                6,
                5,
                22
            ]
        },
        "shengfuList": [
            2,
            2,
            1,
            2,
            1,
            1,
            1,
            1
        ]
    },
    {
        "id": 150,
        "no": 80406,
        "AInfo": {
            "name": "118-吾命不由天",
            "zhanli": 8,
            "hero": [
                17,
                11,
                3,
                16
            ]
        },
        "BInfo": {
            "name": "110-九亿少女的梦",
            "zhanli": 8,
            "hero": [
                3,
                22,
                2,
                34
            ]
        },
        "shengfuList": [
            2,
            2,
            2,
            2,
            2
        ]
    },
    {
        "id": 151,
        "no": 80407,
        "AInfo": {
            "name": "119-逆光 逐",
            "zhanli": 7,
            "hero": [
                13,
                6,
                5,
                22
            ]
        },
        "BInfo": {
            "name": "118-吾命不由天",
            "zhanli": 8,
            "hero": [
                17,
                11,
                3,
                16
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 152,
        "no": 80408,
        "AInfo": {
            "name": "117-不过须臾",
            "zhanli": 8,
            "hero": [
                3,
                25,
                20,
                36
            ]
        },
        "BInfo": {
            "name": "110-九亿少女的梦",
            "zhanli": 8,
            "hero": [
                3,
                22,
                2,
                34
            ]
        },
        "shengfuList": [
            1,
            1,
            2,
            2,
            2,
            1,
            2,
            1,
            1
        ]
    },
    {
        "id": 153,
        "no": 80501,
        "AInfo": {
            "name": "129-橙子",
            "zhanli": 8,
            "hero": [
                13,
                9,
                6,
                22
            ]
        },
        "BInfo": {
            "name": "137-鹰の一手",
            "zhanli": 6,
            "hero": [
                11,
                17,
                3,
                32
            ]
        },
        "shengfuList": [
            1,
            1,
            2,
            1,
            1,
            1
        ]
    },
    {
        "id": 154,
        "no": 80502,
        "AInfo": {
            "name": "149-灰企鹅呆瓜",
            "zhanli": 7,
            "hero": [
                5,
                38,
                41,
                1
            ]
        },
        "BInfo": {
            "name": "151-星空",
            "zhanli": 5,
            "hero": [
                38,
                29,
                34,
                36
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            2,
            2
        ]
    },
    {
        "id": 155,
        "no": 80503,
        "AInfo": {
            "name": "148-大核桃",
            "zhanli": 7,
            "hero": [
                22,
                37,
                32,
                3
            ]
        },
        "BInfo": {
            "name": "145-杜佳捷",
            "zhanli": 5,
            "hero": [
                38,
                29,
                36,
                2
            ]
        },
        "shengfuList": [
            1,
            1,
            1,
            1,
            2,
            1
        ]
    },
    {
        "id": 156,
        "no": 80504,
        "AInfo": {
            "name": "146-KB",
            "zhanli": 8,
            "hero": [
                3,
                34,
                12,
                36
            ]
        },
        "BInfo": {
            "name": "157-段",
            "zhanli": 9,
            "hero": [
                4,
                5,
                7,
                3
            ]
        },
        "shengfuList": [
            2,
            1,
            0,
            0,
            2,
            0
        ]
    },
    {
        "id": 157,
        "no": 80505,
        "AInfo": {
            "name": "129-橙子",
            "zhanli": 8,
            "hero": [
                13,
                9,
                6,
                22
            ]
        },
        "BInfo": {
            "name": "151-星空",
            "zhanli": 5,
            "hero": [
                38,
                29,
                34,
                36
            ]
        },
        "shengfuList": [
            2,
            1,
            0,
            1,
            1,
            1
        ]
    },
    {
        "id": 158,
        "no": 80506,
        "AInfo": {
            "name": "148-大核桃",
            "zhanli": 7,
            "hero": [
                22,
                37,
                32,
                3
            ]
        },
        "BInfo": {
            "name": "157-段",
            "zhanli": 9,
            "hero": [
                4,
                5,
                7,
                3
            ]
        },
        "shengfuList": [
            2,
            1,
            2,
            2,
            2,
            2
        ]
    },
    {
        "id": 159,
        "no": 80507,
        "AInfo": {
            "name": "151-星空",
            "zhanli": 5,
            "hero": [
                38,
                29,
                34,
                36
            ]
        },
        "BInfo": {
            "name": "148-大核桃",
            "zhanli": 7,
            "hero": [
                22,
                37,
                32,
                3
            ]
        },
        "shengfuList": [
            1,
            1,
            2,
            2,
            1,
            1,
            1
        ]
    },
    {
        "id": 160,
        "no": 80508,
        "AInfo": {
            "name": "129-橙子",
            "zhanli": 8,
            "hero": [
                13,
                9,
                6,
                22
            ]
        },
        "BInfo": {
            "name": "157-段",
            "zhanli": 9,
            "hero": [
                4,
                5,
                7,
                3
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 161,
        "no": 80601,
        "AInfo": {
            "name": "166-顾圆（水貂兔",
            "zhanli": 7,
            "hero": [
                13,
                6,
                39,
                22
            ]
        },
        "BInfo": {
            "name": "190-神秘人物",
            "zhanli": 7,
            "hero": [
                6,
                13,
                37,
                22
            ]
        },
        "shengfuList": [
            1,
            2,
            2,
            1,
            1,
            2,
            2,
            2
        ]
    },
    {
        "id": 162,
        "no": 80602,
        "AInfo": {
            "name": "177-烟头烫外星人",
            "zhanli": 7,
            "hero": [
                5,
                28,
                41,
                11
            ]
        },
        "BInfo": {
            "name": "171-Lawren",
            "zhanli": 6,
            "hero": [
                11,
                19,
                1,
                5
            ]
        },
        "shengfuList": [
            1,
            1,
            2,
            2,
            2,
            1,
            1,
            1
        ]
    },
    {
        "id": 163,
        "no": 80603,
        "AInfo": {
            "name": "184-吾魂因土",
            "zhanli": 6,
            "hero": [
                38,
                29,
                36,
                34
            ]
        },
        "BInfo": {
            "name": "170-阿源",
            "zhanli": 9,
            "hero": [
                4,
                7,
                3,
                35
            ]
        },
        "shengfuList": [
            2,
            2,
            0,
            0,
            2
        ]
    },
    {
        "id": 164,
        "no": 80604,
        "AInfo": {
            "name": "166-阿白",
            "zhanli": 7,
            "hero": [
                36,
                10,
                9,
                2
            ]
        },
        "BInfo": {
            "name": "191-理解力",
            "zhanli": 7,
            "hero": [
                6,
                13,
                22,
                37
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            1
        ]
    },
    {
        "id": 165,
        "no": 80605,
        "AInfo": {
            "name": "190-神秘人物",
            "zhanli": 7,
            "hero": [
                6,
                13,
                37,
                22
            ]
        },
        "BInfo": {
            "name": "177-烟头烫外星人",
            "zhanli": 7,
            "hero": [
                5,
                28,
                41,
                11
            ]
        },
        "shengfuList": [
            1,
            1,
            1,
            1,
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 166,
        "no": 80606,
        "AInfo": {
            "name": "170-阿源",
            "zhanli": 9,
            "hero": [
                4,
                7,
                3,
                35
            ]
        },
        "BInfo": {
            "name": "166-阿白",
            "zhanli": 7,
            "hero": [
                36,
                10,
                9,
                2
            ]
        },
        "shengfuList": [
            1,
            1,
            2,
            2,
            1,
            2,
            1,
            2,
            1
        ]
    },
    {
        "id": 167,
        "no": 80607,
        "AInfo": {
            "name": "190-神秘人物",
            "zhanli": 7,
            "hero": [
                6,
                13,
                37,
                22
            ]
        },
        "BInfo": {
            "name": "166-阿白",
            "zhanli": 7,
            "hero": [
                36,
                10,
                9,
                2
            ]
        },
        "shengfuList": [
            2,
            1,
            1,
            2,
            2,
            1,
            2,
            2
        ]
    },
    {
        "id": 168,
        "no": 80608,
        "AInfo": {
            "name": "177-烟头烫外星人",
            "zhanli": 7,
            "hero": [
                5,
                28,
                41,
                11
            ]
        },
        "BInfo": {
            "name": "170-阿源",
            "zhanli": 9,
            "hero": [
                4,
                7,
                3,
                35
            ]
        },
        "shengfuList": [
            1,
            2,
            1,
            1,
            2,
            2,
            2,
            1,
            1
        ]
    },
    {
        "id": 169,
        "no": 80701,
        "AInfo": {
            "name": "200-黑曜",
            "zhanli": 6,
            "hero": [
                2,
                22,
                37,
                6
            ]
        },
        "BInfo": {
            "name": "204-袁骏",
            "zhanli": 6,
            "hero": [
                22,
                30,
                2,
                37
            ]
        },
        "shengfuList": [
            2,
            2,
            2,
            2,
            2
        ]
    },
    {
        "id": 170,
        "no": 80702,
        "AInfo": {
            "name": "204-天地小猪",
            "zhanli": 5,
            "hero": [
                30,
                22,
                2,
                37
            ]
        },
        "BInfo": {
            "name": "206-电量不足",
            "zhanli": 8,
            "hero": [
                3,
                11,
                25,
                29
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 171,
        "no": 80703,
        "AInfo": {
            "name": "193-泡泡跑得快",
            "zhanli": 6,
            "hero": [
                16,
                11,
                17,
                3
            ]
        },
        "BInfo": {
            "name": "200-镇魂 CSI",
            "zhanli": 8,
            "hero": [
                3,
                11,
                36,
                25
            ]
        },
        "shengfuList": [
            0,
            2,
            2,
            1,
            0,
            1,
            2
        ]
    },
    {
        "id": 172,
        "no": 80704,
        "AInfo": {
            "name": "194-Dang",
            "zhanli": 6,
            "hero": [
                2,
                22,
                6,
                30
            ]
        },
        "BInfo": {
            "name": "200-perry.",
            "zhanli": 7,
            "hero": [
                30,
                40,
                25,
                34
            ]
        },
        "shengfuList": [
            1,
            2,
            1,
            2,
            1,
            1,
            1
        ]
    },
    {
        "id": 173,
        "no": 80705,
        "AInfo": {
            "name": "204-袁骏",
            "zhanli": 6,
            "hero": [
                22,
                30,
                2,
                37
            ]
        },
        "BInfo": {
            "name": "206-电量不足",
            "zhanli": 8,
            "hero": [
                3,
                11,
                25,
                29
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 174,
        "no": 80706,
        "AInfo": {
            "name": "200-镇魂 CSI",
            "zhanli": 8,
            "hero": [
                3,
                11,
                36,
                25
            ]
        },
        "BInfo": {
            "name": "194-Dang",
            "zhanli": 6,
            "hero": [
                2,
                22,
                6,
                30
            ]
        },
        "shengfuList": [
            1,
            1,
            1,
            2,
            1,
            2,
            1
        ]
    },
    {
        "id": 175,
        "no": 80707,
        "AInfo": {
            "name": "204-袁骏",
            "zhanli": 6,
            "hero": [
                22,
                30,
                2,
                37
            ]
        },
        "BInfo": {
            "name": "194-Dang",
            "zhanli": 6,
            "hero": [
                2,
                22,
                6,
                30
            ]
        },
        "shengfuList": [
            2,
            1,
            1,
            2,
            2,
            1,
            2,
            1,
            2
        ]
    },
    {
        "id": 176,
        "no": 80708,
        "AInfo": {
            "name": "206-电量不足",
            "zhanli": 8,
            "hero": [
                3,
                11,
                25,
                29
            ]
        },
        "BInfo": {
            "name": "200-镇魂 CSI",
            "zhanli": 8,
            "hero": [
                3,
                11,
                36,
                25
            ]
        },
        "shengfuList": [
            1,
            1,
            2,
            1,
            1,
            2,
            2,
            1
        ]
    },
    {
        "id": 177,
        "no": 80801,
        "AInfo": {
            "name": "230-乱舞夜樱",
            "zhanli": 9,
            "hero": [
                3,
                5,
                11,
                41
            ]
        },
        "BInfo": {
            "name": "235-陈勇",
            "zhanli": 3,
            "hero": [
                34,
                3,
                40,
                36
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 178,
        "no": 80802,
        "AInfo": {
            "name": "232-不是我鸭",
            "zhanli": 3,
            "hero": [
                22,
                2,
                37,
                6
            ]
        },
        "BInfo": {
            "name": "238-TKCiVi",
            "zhanli": 7,
            "hero": [
                37,
                32,
                3,
                22
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 179,
        "no": 80803,
        "AInfo": {
            "name": "232-三火",
            "zhanli": 4,
            "hero": [
                22,
                2,
                37,
                30
            ]
        },
        "BInfo": {
            "name": "234-律师",
            "zhanli": 9,
            "hero": [
                7,
                4,
                3,
                35
            ]
        },
        "shengfuList": [
            0,
            1,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 180,
        "no": 80804,
        "AInfo": {
            "name": "246-浮生若梦",
            "zhanli": 3,
            "hero": [
                22,
                2,
                9,
                34
            ]
        },
        "BInfo": {
            "name": "253-余月",
            "zhanli": 7,
            "hero": [
                5,
                41,
                13,
                1
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 181,
        "no": 80805,
        "AInfo": {
            "name": "230-乱舞夜樱",
            "zhanli": 9,
            "hero": [
                3,
                5,
                11,
                41
            ]
        },
        "BInfo": {
            "name": "238-TKCiVi",
            "zhanli": 7,
            "hero": [
                37,
                32,
                3,
                22
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 182,
        "no": 80806,
        "AInfo": {
            "name": "234-律师",
            "zhanli": 9,
            "hero": [
                7,
                4,
                3,
                35
            ]
        },
        "BInfo": {
            "name": "253-余月",
            "zhanli": 7,
            "hero": [
                5,
                41,
                13,
                1
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 183,
        "no": 80807,
        "AInfo": {
            "name": "230-乱舞夜樱",
            "zhanli": 9,
            "hero": [
                3,
                5,
                11,
                41
            ]
        },
        "BInfo": {
            "name": "253-余月",
            "zhanli": 7,
            "hero": [
                5,
                41,
                13,
                1
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 184,
        "no": 80808,
        "AInfo": {
            "name": "238-TKCiVi",
            "zhanli": 7,
            "hero": [
                37,
                32,
                3,
                22
            ]
        },
        "BInfo": {
            "name": "234-律师",
            "zhanli": 9,
            "hero": [
                7,
                4,
                3,
                35
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 185,
        "no": 80901,
        "AInfo": {
            "name": "262-陈炜鹏",
            "zhanli": 8,
            "hero": [
                29,
                3,
                34,
                36
            ]
        },
        "BInfo": {
            "name": "281-太阳出来去爬",
            "zhanli": 7,
            "hero": [
                1,
                41,
                5,
                3
            ]
        },
        "shengfuList": [
            2,
            1,
            1,
            2,
            1,
            1,
            1
        ]
    },
    {
        "id": 186,
        "no": 80902,
        "AInfo": {
            "name": "257-北熙辰、",
            "zhanli": 3,
            "hero": [
                22,
                30,
                2,
                37
            ]
        },
        "BInfo": {
            "name": "265-阿源",
            "zhanli": 9,
            "hero": [
                3,
                37,
                6,
                32
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 187,
        "no": 80903,
        "AInfo": {
            "name": "263-RF",
            "zhanli": 5,
            "hero": [
                2,
                22,
                6,
                37
            ]
        },
        "BInfo": {
            "name": "265-凤凰涅槃",
            "zhanli": 5,
            "hero": [
                7,
                19,
                1,
                21
            ]
        },
        "shengfuList": [
            1,
            2,
            1,
            2,
            1,
            2,
            2,
            1,
            1
        ]
    },
    {
        "id": 188,
        "no": 80904,
        "AInfo": {
            "name": "266-柴腾凯",
            "zhanli": 5,
            "hero": [
                37,
                6,
                2,
                22
            ]
        },
        "BInfo": {
            "name": "281-神14871...",
            "zhanli": 6,
            "hero": [
                1,
                5,
                41,
                13
            ]
        },
        "shengfuList": [
            1,
            2,
            2,
            2,
            2,
            2
        ]
    },
    {
        "id": 189,
        "no": 80905,
        "AInfo": {
            "name": "262-陈炜鹏",
            "zhanli": 8,
            "hero": [
                29,
                3,
                34,
                36
            ]
        },
        "BInfo": {
            "name": "265-阿源",
            "zhanli": 9,
            "hero": [
                3,
                37,
                6,
                32
            ]
        },
        "shengfuList": [
            2,
            1,
            2,
            2,
            2,
            1,
            2
        ]
    },
    {
        "id": 190,
        "no": 80906,
        "AInfo": {
            "name": "263-RF",
            "zhanli": 5,
            "hero": [
                2,
                22,
                6,
                37
            ]
        },
        "BInfo": {
            "name": "281-神14871...",
            "zhanli": 6,
            "hero": [
                1,
                5,
                41,
                13
            ]
        },
        "shengfuList": [
            1,
            2,
            2,
            2,
            2,
            2
        ]
    },
    {
        "id": 191,
        "no": 80907,
        "AInfo": {
            "name": "262-陈炜鹏",
            "zhanli": 8,
            "hero": [
                29,
                3,
                34,
                36
            ]
        },
        "BInfo": {
            "name": "263-RF",
            "zhanli": 5,
            "hero": [
                2,
                22,
                6,
                37
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 192,
        "no": 80908,
        "AInfo": {
            "name": "265-阿源",
            "zhanli": 9,
            "hero": [
                3,
                37,
                6,
                32
            ]
        },
        "BInfo": {
            "name": "281-神14871...",
            "zhanli": 6,
            "hero": [
                1,
                5,
                41,
                13
            ]
        },
        "shengfuList": [
            0,
            1,
            1,
            0,
            0
        ]
    },
    {
        "id": 193,
        "no": 81001,
        "AInfo": {
            "name": "292-舒适圈",
            "zhanli": 8,
            "hero": [
                4,
                33,
                7,
                35
            ]
        },
        "BInfo": {
            "name": "318-魂殇",
            "zhanli": 5,
            "hero": [
                2,
                22,
                37,
                30
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 194,
        "no": 81002,
        "AInfo": {
            "name": "311-大黑鱼",
            "zhanli": 7,
            "hero": [
                2,
                39,
                22,
                30
            ]
        },
        "BInfo": {
            "name": "298-H......",
            "zhanli": 6,
            "hero": [
                2,
                22,
                6,
                39
            ]
        },
        "shengfuList": [
            1,
            2,
            1,
            1,
            1,
            2,
            1
        ]
    },
    {
        "id": 195,
        "no": 81003,
        "AInfo": {
            "name": "318-咒法巨犟格罗",
            "zhanli": 6,
            "hero": [
                7,
                4,
                17,
                38
            ]
        },
        "BInfo": {
            "name": "303-徐yang",
            "zhanli": 6,
            "hero": [
                3,
                34,
                40,
                36
            ]
        },
        "shengfuList": [
            2,
            1,
            1,
            1,
            2,
            1,
            2,
            2,
            2
        ]
    },
    {
        "id": 196,
        "no": 81004,
        "AInfo": {
            "name": "296-13 GOR",
            "zhanli": 6,
            "hero": [
                4,
                35,
                3,
                18
            ]
        },
        "BInfo": {
            "name": "318-糯米糍滋",
            "zhanli": 8,
            "hero": [
                13,
                6,
                5,
                4
            ]
        },
        "shengfuList": [
            1,
            0,
            2,
            2,
            2,
            0
        ]
    },
    {
        "id": 197,
        "no": 81005,
        "AInfo": {
            "name": "292-舒适圈",
            "zhanli": 8,
            "hero": [
                4,
                33,
                7,
                35
            ]
        },
        "BInfo": {
            "name": "311-大黑鱼",
            "zhanli": 7,
            "hero": [
                2,
                39,
                22,
                30
            ]
        },
        "shengfuList": [
            1,
            1,
            2,
            2,
            2,
            1,
            1,
            2,
            2
        ]
    },
    {
        "id": 198,
        "no": 81006,
        "AInfo": {
            "name": "303-徐yang",
            "zhanli": 6,
            "hero": [
                3,
                34,
                40,
                36
            ]
        },
        "BInfo": {
            "name": "318-糯米糍滋",
            "zhanli": 8,
            "hero": [
                13,
                6,
                5,
                4
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 199,
        "no": 81007,
        "AInfo": {
            "name": "292-舒适圈",
            "zhanli": 8,
            "hero": [
                4,
                33,
                7,
                35
            ]
        },
        "BInfo": {
            "name": "303-徐yang",
            "zhanli": 8,
            "hero": [
                3,
                34,
                40,
                36
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 200,
        "no": 81008,
        "AInfo": {
            "name": "311-大黑鱼",
            "zhanli": 7,
            "hero": [
                2,
                39,
                22,
                30
            ]
        },
        "BInfo": {
            "name": "318-糯米糍滋",
            "zhanli": 8,
            "hero": [
                13,
                6,
                5,
                4
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 201,
        "no": 81101,
        "AInfo": {
            "name": "340-暗影",
            "zhanli": 5,
            "hero": [
                2,
                30,
                22,
                37
            ]
        },
        "BInfo": {
            "name": "335-代理记账Ma",
            "zhanli": 5,
            "hero": [
                3,
                34,
                29,
                40
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 202,
        "no": 81102,
        "AInfo": {
            "name": "337-入眼",
            "zhanli": 8,
            "hero": [
                5,
                4,
                11,
                41
            ]
        },
        "BInfo": {
            "name": "349-游乐园",
            "zhanli": 7,
            "hero": [
                5,
                41,
                4,
                11
            ]
        },
        "shengfuList": [
            2,
            2,
            0,
            0,
            1,
            1,
            0
        ]
    },
    {
        "id": 203,
        "no": 81103,
        "AInfo": {
            "name": "340-海夜浪涛涛",
            "zhanli": 5,
            "hero": [
                1,
                13,
                41,
                5
            ]
        },
        "BInfo": {
            "name": "336-药膳粥",
            "zhanli": 8,
            "hero": [
                5,
                3,
                41,
                11
            ]
        },
        "shengfuList": [
            0,
            0,
            2,
            0,
            0
        ]
    },
    {
        "id": 204,
        "no": 81104,
        "AInfo": {
            "name": "337-入眼",
            "zhanli": 7,
            "hero": [
                38,
                4,
                41,
                29
            ]
        },
        "BInfo": {
            "name": "346-巴基大神",
            "zhanli": 5,
            "hero": [
                28,
                39,
                22,
                37
            ]
        },
        "shengfuList": [
            0,
            0,
            2,
            0,
            0,
            1
        ]
    },
    {
        "id": 205,
        "no": 81105,
        "AInfo": {
            "name": "340-暗影",
            "zhanli": 5,
            "hero": [
                2,
                30,
                22,
                37
            ]
        },
        "BInfo": {
            "name": "337-入眼",
            "zhanli": 8,
            "hero": [
                5,
                4,
                11,
                41
            ]
        },
        "shengfuList": [
            2,
            1,
            2,
            2,
            1,
            2,
            2
        ]
    },
    {
        "id": 206,
        "no": 81106,
        "AInfo": {
            "name": "336-药膳粥",
            "zhanli": 8,
            "hero": [
                5,
                3,
                41,
                11
            ]
        },
        "BInfo": {
            "name": "337-入眼",
            "zhanli": 7,
            "hero": [
                38,
                4,
                41,
                29
            ]
        },
        "shengfuList": [
            1,
            2,
            1,
            2,
            1,
            2,
            1,
            1
        ]
    },
    {
        "id": 207,
        "no": 81107,
        "AInfo": {
            "name": "340-暗影",
            "zhanli": 5,
            "hero": [
                2,
                30,
                22,
                37
            ]
        },
        "BInfo": {
            "name": "337-入眼",
            "zhanli": 7,
            "hero": [
                38,
                4,
                41,
                29
            ]
        },
        "shengfuList": [
            2,
            2,
            1,
            0,
            2,
            2
        ]
    },
    {
        "id": 208,
        "no": 81108,
        "AInfo": {
            "name": "337-入眼",
            "zhanli": 8,
            "hero": [
                5,
                4,
                11,
                41
            ]
        },
        "BInfo": {
            "name": "336-药膳粥",
            "zhanli": 8,
            "hero": [
                5,
                3,
                41,
                11
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 209,
        "no": 81201,
        "AInfo": {
            "name": "354-Sky",
            "zhanli": 7,
            "hero": [
                11,
                5,
                41,
                1
            ]
        },
        "BInfo": {
            "name": "353-善和",
            "zhanli": 6,
            "hero": [
                2,
                22,
                30,
                37
            ]
        },
        "shengfuList": [
            1,
            1,
            1,
            1,
            1
        ]
    },
    {
        "id": 210,
        "no": 81202,
        "AInfo": {
            "name": "354-柴腾凯",
            "zhanli": 7,
            "hero": [
                5,
                1,
                41,
                11
            ]
        },
        "BInfo": {
            "name": "353-善霭",
            "zhanli": 7,
            "hero": [
                3,
                29,
                11,
                4
            ]
        },
        "shengfuList": [
            2,
            1,
            2,
            2,
            1,
            2,
            1,
            2
        ]
    },
    {
        "id": 211,
        "no": 81203,
        "AInfo": {
            "name": "354-洎信",
            "zhanli": 7,
            "hero": [
                2,
                22,
                6,
                37
            ]
        },
        "BInfo": {
            "name": "354-矢",
            "zhanli": 5,
            "hero": [
                37,
                22,
                2,
                9
            ]
        },
        "shengfuList": [
            0,
            1,
            1,
            0,
            0
        ]
    },
    {
        "id": 212,
        "no": 81204,
        "AInfo": {
            "name": "369-一见如故",
            "zhanli": 5,
            "hero": [
                3,
                34,
                25,
                36
            ]
        },
        "BInfo": {
            "name": "363-昵称不重要",
            "zhanli": 5,
            "hero": [
                7,
                33,
                4,
                35
            ]
        },
        "shengfuList": [
            2,
            1,
            2,
            1,
            2,
            1,
            1,
            1
        ]
    },
    {
        "id": 213,
        "no": 81205,
        "AInfo": {
            "name": "354-Sky",
            "zhanli": 7,
            "hero": [
                11,
                5,
                41,
                1
            ]
        },
        "BInfo": {
            "name": "353-善霭",
            "zhanli": 7,
            "hero": [
                3,
                29,
                11,
                4
            ]
        },
        "shengfuList": [
            2,
            2,
            1,
            2,
            2,
            2
        ]
    },
    {
        "id": 214,
        "no": 81206,
        "AInfo": {
            "name": "354-洎信",
            "zhanli": 7,
            "hero": [
                2,
                22,
                6,
                37
            ]
        },
        "BInfo": {
            "name": "369-一见如故",
            "zhanli": 5,
            "hero": [
                3,
                34,
                25,
                36
            ]
        },
        "shengfuList": [
            1,
            0,
            0,
            0,
            1
        ]
    },
    {
        "id": 215,
        "no": 81207,
        "AInfo": {
            "name": "354-Sky",
            "zhanli": 7,
            "hero": [
                11,
                5,
                41,
                1
            ]
        },
        "BInfo": {
            "name": "369-一见如故",
            "zhanli": 5,
            "hero": [
                3,
                34,
                25,
                36
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 216,
        "no": 81208,
        "AInfo": {
            "name": "353-善霭",
            "zhanli": 7,
            "hero": [
                3,
                29,
                11,
                4
            ]
        },
        "BInfo": {
            "name": "354-洎信",
            "zhanli": 7,
            "hero": [
                2,
                22,
                6,
                37
            ]
        },
        "shengfuList": [
            2,
            1,
            1,
            2,
            1,
            2,
            1,
            1
        ]
    },
    {
        "id": 217,
        "no": 81301,
        "AInfo": {
            "name": "393-喵_LOVE...",
            "zhanli": 6,
            "hero": [
                4,
                5,
                41,
                11
            ]
        },
        "BInfo": {
            "name": "397-独眼king",
            "zhanli": 8,
            "hero": [
                28,
                4,
                39,
                11
            ]
        },
        "shengfuList": [
            0,
            2,
            2,
            2,
            0
        ]
    },
    {
        "id": 218,
        "no": 81302,
        "AInfo": {
            "name": "406-何稀泥",
            "zhanli": 6,
            "hero": [
                39,
                22,
                40,
                30
            ]
        },
        "BInfo": {
            "name": "398-一只奶黄包",
            "zhanli": 8,
            "hero": [
                3,
                40,
                29,
                34
            ]
        },
        "shengfuList": [
            0,
            2,
            2,
            2,
            0
        ]
    },
    {
        "id": 219,
        "no": 81303,
        "AInfo": {
            "name": "407-龙",
            "zhanli": 5,
            "hero": [
                5,
                41,
                38,
                11
            ]
        },
        "BInfo": {
            "name": "385-从前",
            "zhanli": 4,
            "hero": [
                39,
                22,
                2,
                30
            ]
        },
        "shengfuList": [
            0,
            1,
            1,
            2,
            0,
            2,
            2,
            1
        ]
    },
    {
        "id": 220,
        "no": 81304,
        "AInfo": {
            "name": "385-WO笑笑",
            "zhanli": 7,
            "hero": [
                4,
                5,
                11,
                41
            ]
        },
        "BInfo": {
            "name": "395-变秃方能变强",
            "zhanli": 7,
            "hero": [
                11,
                5,
                41,
                4
            ]
        },
        "shengfuList": [
            1,
            2,
            1,
            1,
            2,
            2,
            1,
            1
        ]
    },
    {
        "id": 221,
        "no": 81305,
        "AInfo": {
            "name": "397-独眼king",
            "zhanli": 8,
            "hero": [
                28,
                4,
                39,
                11
            ]
        },
        "BInfo": {
            "name": "398-一只奶黄包",
            "zhanli": 8,
            "hero": [
                3,
                40,
                29,
                34
            ]
        },
        "shengfuList": [
            1,
            2,
            2,
            2,
            2,
            2
        ]
    },
    {
        "id": 222,
        "no": 81306,
        "AInfo": {
            "name": "407-龙",
            "zhanli": 5,
            "hero": [
                5,
                41,
                38,
                11
            ]
        },
        "BInfo": {
            "name": "385-WO笑笑",
            "zhanli": 7,
            "hero": [
                4,
                5,
                11,
                41
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 223,
        "no": 81307,
        "AInfo": {
            "name": "397-独眼king",
            "zhanli": 8,
            "hero": [
                28,
                4,
                39,
                11
            ]
        },
        "BInfo": {
            "name": "407-龙",
            "zhanli": 5,
            "hero": [
                5,
                41,
                38,
                11
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 224,
        "no": 81308,
        "AInfo": {
            "name": "398-一只奶黄包",
            "zhanli": 8,
            "hero": [
                3,
                40,
                29,
                34
            ]
        },
        "BInfo": {
            "name": "385-WO笑笑",
            "zhanli": 7,
            "hero": [
                4,
                5,
                11,
                41
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 225,
        "no": 81401,
        "AInfo": {
            "name": "418-恶势力",
            "zhanli": 8,
            "hero": [
                4,
                3,
                7,
                29
            ]
        },
        "BInfo": {
            "name": "417-建峰",
            "zhanli": 5,
            "hero": [
                3,
                36,
                25,
                34
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 226,
        "no": 81402,
        "AInfo": {
            "name": "439-林某某",
            "zhanli": 6,
            "hero": [
                11,
                5,
                41,
                4
            ]
        },
        "BInfo": {
            "name": "黎悦韬",
            "zhanli": 6,
            "hero": [
                5,
                11,
                41,
                3
            ]
        },
        "shengfuList": [
            2,
            1,
            1,
            1,
            2,
            2,
            2,
            1,
            2
        ]
    },
    {
        "id": 227,
        "no": 81403,
        "AInfo": {
            "name": "434-徐乐",
            "zhanli": 5,
            "hero": [
                37,
                2,
                22,
                30
            ]
        },
        "BInfo": {
            "name": "441-父爱如山",
            "zhanli": 4,
            "hero": [
                11,
                17,
                41,
                8
            ]
        },
        "shengfuList": [
            2,
            2,
            1,
            1,
            2,
            1,
            1,
            1
        ]
    },
    {
        "id": 228,
        "no": 81404,
        "AInfo": {
            "name": "418-想要猫爬架",
            "zhanli": 8,
            "hero": [
                5,
                41,
                4,
                1
            ]
        },
        "BInfo": {
            "name": "419-小杜",
            "zhanli": 6,
            "hero": [
                4,
                35,
                18,
                7
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 229,
        "no": 81405,
        "AInfo": {
            "name": "418-恶势力",
            "zhanli": 8,
            "hero": [
                4,
                3,
                7,
                29
            ]
        },
        "BInfo": {
            "name": "417-黎悦韬",
            "zhanli": 6,
            "hero": [
                5,
                11,
                41,
                3
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 230,
        "no": 81406,
        "AInfo": {
            "name": "434-徐乐",
            "zhanli": 5,
            "hero": [
                37,
                2,
                22,
                30
            ]
        },
        "BInfo": {
            "name": "418-想要猫爬架",
            "zhanli": 8,
            "hero": [
                5,
                41,
                4,
                1
            ]
        },
        "shengfuList": [
            0,
            0,
            1,
            0,
            0,
            0
        ]
    },
    {
        "id": 231,
        "no": 81407,
        "AInfo": {
            "name": "417-黎悦韬",
            "zhanli": 6,
            "hero": [
                5,
                11,
                41,
                3
            ]
        },
        "BInfo": {
            "name": "434-徐乐",
            "zhanli": 5,
            "hero": [
                37,
                2,
                22,
                30
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 232,
        "no": 81408,
        "AInfo": {
            "name": "418-恶势力",
            "zhanli": 8,
            "hero": [
                4,
                3,
                7,
                29
            ]
        },
        "BInfo": {
            "name": "418-想要猫爬架",
            "zhanli": 8,
            "hero": [
                5,
                41,
                4,
                1
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 233,
        "no": 81501,
        "AInfo": {
            "name": "453-生",
            "zhanli": 4,
            "hero": [
                4,
                29,
                41,
                38
            ]
        },
        "BInfo": {
            "name": "452-Chains",
            "zhanli": 3,
            "hero": [
                9,
                34,
                36,
                29
            ]
        },
        "shengfuList": [
            2,
            2,
            1,
            1,
            1,
            1,
            1
        ]
    },
    {
        "id": 234,
        "no": 81502,
        "AInfo": {
            "name": "468-9527",
            "zhanli": 7,
            "hero": [
                5,
                41,
                38,
                11
            ]
        },
        "BInfo": {
            "name": "450-入眼",
            "zhanli": 4,
            "hero": [
                36,
                9,
                34,
                29
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 235,
        "no": 81503,
        "AInfo": {
            "name": "467-小助手",
            "zhanli": 4,
            "hero": [
                30,
                40,
                34,
                22
            ]
        },
        "BInfo": {
            "name": "458-入眼",
            "zhanli": 5,
            "hero": [
                2,
                6,
                22,
                39
            ]
        },
        "shengfuList": [
            2,
            2,
            2,
            2,
            2
        ]
    },
    {
        "id": 236,
        "no": 81504,
        "AInfo": {
            "name": "449-星星之神",
            "zhanli": 5,
            "hero": [
                4,
                5,
                41,
                11
            ]
        },
        "BInfo": {
            "name": "469-艾雅卧趣",
            "zhanli": 4,
            "hero": [
                6,
                40,
                22,
                30
            ]
        },
        "shengfuList": [
            1,
            1,
            1,
            2,
            1,
            2,
            1
        ]
    },
    {
        "id": 237,
        "no": 81505,
        "AInfo": {
            "name": "453-生",
            "zhanli": 4,
            "hero": [
                4,
                29,
                41,
                38
            ]
        },
        "BInfo": {
            "name": "468-9527",
            "zhanli": 7,
            "hero": [
                5,
                41,
                38,
                11
            ]
        },
        "shengfuList": [
            0,
            2,
            2,
            1,
            0,
            1,
            2
        ]
    },
    {
        "id": 238,
        "no": 81506,
        "AInfo": {
            "name": "458-入眼",
            "zhanli": 5,
            "hero": [
                2,
                6,
                22,
                39
            ]
        },
        "BInfo": {
            "name": "449-星星之神",
            "zhanli": 5,
            "hero": [
                4,
                5,
                41,
                11
            ]
        },
        "shengfuList": [
            1,
            2,
            1,
            1,
            1,
            2,
            1
        ]
    },
    {
        "id": 239,
        "no": 81507,
        "AInfo": {
            "name": "453-生",
            "zhanli": 4,
            "hero": [
                4,
                29,
                41,
                38
            ]
        },
        "BInfo": {
            "name": "449-星星之神",
            "zhanli": 5,
            "hero": [
                4,
                5,
                41,
                11
            ]
        },
        "shengfuList": [
            1,
            2,
            2,
            1,
            2,
            2,
            2
        ]
    },
    {
        "id": 240,
        "no": 81508,
        "AInfo": {
            "name": "468-9527",
            "zhanli": 7,
            "hero": [
                5,
                41,
                38,
                11
            ]
        },
        "BInfo": {
            "name": "458-入眼",
            "zhanli": 5,
            "hero": [
                2,
                6,
                22,
                39
            ]
        },
        "shengfuList": [
            2,
            1,
            1,
            1,
            1,
            1
        ]
    },
    {
        "id": 241,
        "no": 90101,
        "AInfo": {
            "name": "31-张麻子",
            "zhanli": 4,
            "hero": [
                30,
                2,
                22,
                39
            ]
        },
        "BInfo": {
            "name": "27-热血战歌",
            "zhanli": 9,
            "hero": [
                3,
                34,
                40,
                36
            ]
        },
        "shengfuList": [
            0,
            1,
            2,
            0,
            2,
            2
        ]
    },
    {
        "id": 242,
        "no": 90102,
        "AInfo": {
            "name": "19-超级赛亚人",
            "zhanli": 7,
            "hero": [
                13,
                5,
                41,
                30
            ]
        },
        "BInfo": {
            "name": "11-桐人",
            "zhanli": 6,
            "hero": [
                30,
                2,
                6,
                22
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 243,
        "no": 90103,
        "AInfo": {
            "name": "31-杭州有人帮",
            "zhanli": 5,
            "hero": [
                3,
                34,
                36,
                25
            ]
        },
        "BInfo": {
            "name": "12-果冻",
            "zhanli": 5,
            "hero": [
                11,
                16,
                17,
                27
            ]
        },
        "shengfuList": [
            2,
            1,
            1,
            2,
            2,
            1,
            2,
            2
        ]
    },
    {
        "id": 244,
        "no": 90104,
        "AInfo": {
            "name": "3-Luffy",
            "zhanli": 4,
            "hero": [
                2,
                9,
                22,
                37
            ]
        },
        "BInfo": {
            "name": "26-狗宁",
            "zhanli": 9,
            "hero": [
                4,
                7,
                33,
                17
            ]
        },
        "shengfuList": [
            0,
            0,
            2,
            1,
            0,
            0
        ]
    },
    {
        "id": 245,
        "no": 90105,
        "AInfo": {
            "name": "27-热血战歌",
            "zhanli": 9,
            "hero": [
                3,
                34,
                40,
                36
            ]
        },
        "BInfo": {
            "name": "11-桐人",
            "zhanli": 6,
            "hero": [
                30,
                2,
                6,
                22
            ]
        },
        "shengfuList": [
            1,
            2,
            1,
            1,
            2,
            1,
            2,
            2,
            1
        ]
    },
    {
        "id": 246,
        "no": 90106,
        "AInfo": {
            "name": "12-果冻",
            "zhanli": 5,
            "hero": [
                11,
                16,
                17,
                27
            ]
        },
        "BInfo": {
            "name": "26-狗宁",
            "zhanli": 9,
            "hero": [
                4,
                7,
                33,
                17
            ]
        },
        "shengfuList": [
            2,
            0,
            0,
            0,
            1,
            0
        ]
    },
    {
        "id": 247,
        "no": 90107,
        "AInfo": {
            "name": "11-桐人",
            "zhanli": 6,
            "hero": [
                30,
                2,
                6,
                22
            ]
        },
        "BInfo": {
            "name": "12-果冻",
            "zhanli": 5,
            "hero": [
                11,
                16,
                17,
                27
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 248,
        "no": 90108,
        "AInfo": {
            "name": "27-热血战歌",
            "zhanli": 9,
            "hero": [
                3,
                34,
                40,
                36
            ]
        },
        "BInfo": {
            "name": "26-狗宁",
            "zhanli": 9,
            "hero": [
                4,
                7,
                33,
                17
            ]
        },
        "shengfuList": [
            1,
            2,
            1,
            2,
            1,
            1,
            2,
            1
        ]
    },
    {
        "id": 249,
        "no": 90201,
        "AInfo": {
            "name": "49-ZCY",
            "zhanli": 7,
            "hero": [
                7,
                33,
                4,
                35
            ]
        },
        "BInfo": {
            "name": "43-不如氪金",
            "zhanli": 6,
            "hero": [
                7,
                4,
                5,
                41
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 250,
        "no": 90202,
        "AInfo": {
            "name": "50-氪金真冤种",
            "zhanli": 7,
            "hero": [
                11,
                3,
                5,
                41
            ]
        },
        "BInfo": {
            "name": "43-联名我嘴强",
            "zhanli": 6,
            "hero": [
                3,
                4,
                11,
                35
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 251,
        "no": 90203,
        "AInfo": {
            "name": "52-兵兵",
            "zhanli": 4,
            "hero": [
                2,
                22,
                9,
                24
            ]
        },
        "BInfo": {
            "name": "41-fat",
            "zhanli": 8,
            "hero": [
                38,
                4,
                5,
                41
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 252,
        "no": 90204,
        "AInfo": {
            "name": "43-力哥",
            "zhanli": 5,
            "hero": [
                3,
                29,
                40,
                34
            ]
        },
        "BInfo": {
            "name": "64-=",
            "zhanli": 7,
            "hero": [
                38,
                29,
                40,
                36
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 253,
        "no": 90205,
        "AInfo": {
            "name": "49-ZCY",
            "zhanli": 7,
            "hero": [
                7,
                33,
                4,
                35
            ]
        },
        "BInfo": {
            "name": "50-氪金真冤种",
            "zhanli": 7,
            "hero": [
                11,
                3,
                5,
                41
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 254,
        "no": 90206,
        "AInfo": {
            "name": "41-fat",
            "zhanli": 8,
            "hero": [
                38,
                4,
                5,
                41
            ]
        },
        "BInfo": {
            "name": "64-=",
            "zhanli": 7,
            "hero": [
                38,
                29,
                40,
                36
            ]
        },
        "shengfuList": [
            2,
            1,
            2,
            1,
            2,
            2,
            1,
            1,
            1
        ]
    },
    {
        "id": 255,
        "no": 90207,
        "AInfo": {
            "name": "49-ZCY",
            "zhanli": 7,
            "hero": [
                7,
                33,
                4,
                35
            ]
        },
        "BInfo": {
            "name": "64-=",
            "zhanli": 7,
            "hero": [
                38,
                29,
                40,
                36
            ]
        },
        "shengfuList": [
            2,
            1,
            0,
            0,
            2,
            1,
            0
        ]
    },
    {
        "id": 256,
        "no": 90208,
        "AInfo": {
            "name": "50-氪金真冤种",
            "zhanli": 7,
            "hero": [
                11,
                3,
                5,
                41
            ]
        },
        "BInfo": {
            "name": "41-fat",
            "zhanli": 8,
            "hero": [
                38,
                4,
                5,
                41
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 257,
        "no": 90301,
        "AInfo": {
            "name": "69-伴宫星自",
            "zhanli": 9,
            "hero": [
                7,
                4,
                5,
                41
            ]
        },
        "BInfo": {
            "name": "81-风",
            "zhanli": 4,
            "hero": [
                22,
                37,
                2,
                9
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            2,
            0
        ]
    },
    {
        "id": 258,
        "no": 90302,
        "AInfo": {
            "name": "69-卓一塑业",
            "zhanli": 8,
            "hero": [
                4,
                5,
                13,
                41
            ]
        },
        "BInfo": {
            "name": "75-倪",
            "zhanli": 5,
            "hero": [
                3,
                40,
                34,
                36
            ]
        },
        "shengfuList": [
            2,
            0,
            1,
            2,
            1,
            0,
            1
        ]
    },
    {
        "id": 259,
        "no": 90303,
        "AInfo": {
            "name": "91-李果",
            "zhanli": 9,
            "hero": [
                13,
                37,
                6,
                22
            ]
        },
        "BInfo": {
            "name": "75-Luo",
            "zhanli": 6,
            "hero": [
                22,
                13,
                6,
                30
            ]
        },
        "shengfuList": [
            1,
            2,
            2,
            1,
            1,
            2,
            1,
            1
        ]
    },
    {
        "id": 260,
        "no": 90304,
        "AInfo": {
            "name": "68-污鸭",
            "zhanli": 5,
            "hero": [
                40,
                30,
                37,
                22
            ]
        },
        "BInfo": {
            "name": "95-熠熠生辉",
            "zhanli": 4,
            "hero": [
                22,
                2,
                30,
                37
            ]
        },
        "shengfuList": [
            1,
            1,
            2,
            1,
            2,
            1,
            1
        ]
    },
    {
        "id": 261,
        "no": 90305,
        "AInfo": {
            "name": "69-伴宫星自",
            "zhanli": 9,
            "hero": [
                7,
                4,
                5,
                41
            ]
        },
        "BInfo": {
            "name": "69-卓一塑业",
            "zhanli": 8,
            "hero": [
                4,
                5,
                13,
                41
            ]
        },
        "shengfuList": [
            2,
            2,
            1,
            1,
            1,
            1,
            1
        ]
    },
    {
        "id": 262,
        "no": 90306,
        "AInfo": {
            "name": "91-李果",
            "zhanli": 9,
            "hero": [
                13,
                37,
                6,
                22
            ]
        },
        "BInfo": {
            "name": "68-污鸭",
            "zhanli": 5,
            "hero": [
                40,
                30,
                37,
                22
            ]
        },
        "shengfuList": [
            2,
            1,
            0,
            1,
            2,
            1,
            0
        ]
    },
    {
        "id": 263,
        "no": 90307,
        "AInfo": {
            "name": "69-卓一塑业",
            "zhanli": 8,
            "hero": [
                4,
                5,
                13,
                41
            ]
        },
        "BInfo": {
            "name": "68-污鸭",
            "zhanli": 5,
            "hero": [
                40,
                30,
                37,
                22
            ]
        },
        "shengfuList": [
            1,
            1,
            2,
            1,
            2,
            1,
            1
        ]
    },
    {
        "id": 264,
        "no": 90308,
        "AInfo": {
            "name": "69-伴宫星自",
            "zhanli": 9,
            "hero": [
                7,
                4,
                5,
                41
            ]
        },
        "BInfo": {
            "name": "91-李果",
            "zhanli": 9,
            "hero": [
                13,
                37,
                6,
                22
            ]
        },
        "shengfuList": [
            1,
            1,
            1,
            2,
            2,
            1,
            1
        ]
    },
    {
        "id": 265,
        "no": 90401,
        "AInfo": {
            "name": "117-不过须臾",
            "zhanli": 7,
            "hero": [
                3,
                20,
                25,
                36
            ]
        },
        "BInfo": {
            "name": "119-白袍暴君",
            "zhanli": 4,
            "hero": [
                36,
                38,
                29,
                25
            ]
        },
        "shengfuList": [
            0,
            0,
            1,
            1,
            0,
            1,
            1
        ]
    },
    {
        "id": 266,
        "no": 90402,
        "AInfo": {
            "name": "119-破风",
            "zhanli": 5,
            "hero": [
                6,
                13,
                22,
                5
            ]
        },
        "BInfo": {
            "name": "118-风尘",
            "zhanli": 6,
            "hero": [
                17,
                11,
                3,
                16
            ]
        },
        "shengfuList": [
            1,
            2,
            1,
            2,
            2,
            1,
            2,
            2
        ]
    },
    {
        "id": 267,
        "no": 90403,
        "AInfo": {
            "name": "100-净添乱的汪汪",
            "zhanli": 5,
            "hero": [
                9,
                2,
                22,
                29
            ]
        },
        "BInfo": {
            "name": "110-九亿少女的梦",
            "zhanli": 7,
            "hero": [
                3,
                2,
                34,
                22
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 268,
        "no": 90404,
        "AInfo": {
            "name": "119-逆光 逐",
            "zhanli": 6,
            "hero": [
                13,
                6,
                5,
                22
            ]
        },
        "BInfo": {
            "name": "105-圣母之拳",
            "zhanli": 4,
            "hero": [
                12,
                20,
                1,
                13
            ]
        },
        "shengfuList": [
            0,
            0,
            2,
            0,
            0,
            0
        ]
    },
    {
        "id": 269,
        "no": 90405,
        "AInfo": {
            "name": "117-不过须臾",
            "zhanli": 7,
            "hero": [
                3,
                20,
                25,
                36
            ]
        },
        "BInfo": {
            "name": "118-风尘",
            "zhanli": 6,
            "hero": [
                17,
                11,
                3,
                16
            ]
        },
        "shengfuList": [
            1,
            1,
            0,
            1,
            1
        ]
    },
    {
        "id": 270,
        "no": 90406,
        "AInfo": {
            "name": "110-九亿少女的梦",
            "zhanli": 7,
            "hero": [
                3,
                2,
                34,
                22
            ]
        },
        "BInfo": {
            "name": "119-逆光 逐",
            "zhanli": 6,
            "hero": [
                13,
                6,
                5,
                22
            ]
        },
        "shengfuList": [
            1,
            2,
            2,
            2,
            2,
            1,
            1,
            2
        ]
    },
    {
        "id": 271,
        "no": 90407,
        "AInfo": {
            "name": "118-风尘",
            "zhanli": 6,
            "hero": [
                17,
                11,
                3,
                16
            ]
        },
        "BInfo": {
            "name": "110-九亿少女的梦",
            "zhanli": 7,
            "hero": [
                3,
                2,
                34,
                22
            ]
        },
        "shengfuList": [
            1,
            1,
            1,
            0,
            2,
            2,
            2,
            2
        ]
    },
    {
        "id": 272,
        "no": 90408,
        "AInfo": {
            "name": "117-不过须臾",
            "zhanli": 7,
            "hero": [
                3,
                20,
                25,
                36
            ]
        },
        "BInfo": {
            "name": "119-逆光 逐",
            "zhanli": 6,
            "hero": [
                13,
                6,
                5,
                22
            ]
        },
        "shengfuList": [
            2,
            2,
            2,
            1,
            2,
            1,
            2
        ]
    },
    {
        "id": 273,
        "no": 90501,
        "AInfo": {
            "name": "129-旧城之下",
            "zhanli": 7,
            "hero": [
                22,
                9,
                2,
                6
            ]
        },
        "BInfo": {
            "name": "157-#",
            "zhanli": 4,
            "hero": [
                5,
                13,
                1,
                41
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            2,
            1,
            0
        ]
    },
    {
        "id": 274,
        "no": 90502,
        "AInfo": {
            "name": "149-灰企鹅呆瓜",
            "zhanli": 6,
            "hero": [
                5,
                38,
                41,
                11
            ]
        },
        "BInfo": {
            "name": "159-Jason",
            "zhanli": 5,
            "hero": [
                5,
                4,
                1,
                23
            ]
        },
        "shengfuList": [
            1,
            2,
            1,
            1,
            1,
            2,
            2,
            1
        ]
    },
    {
        "id": 275,
        "no": 90503,
        "AInfo": {
            "name": "145-SZH",
            "zhanli": 6,
            "hero": [
                6,
                13,
                22,
                37
            ]
        },
        "BInfo": {
            "name": "148-请叫我阿奎",
            "zhanli": 5,
            "hero": [
                38,
                29,
                40,
                34
            ]
        },
        "shengfuList": [
            2,
            1,
            2,
            1,
            2,
            2,
            2
        ]
    },
    {
        "id": 276,
        "no": 90504,
        "AInfo": {
            "name": "148-大核桃",
            "zhanli": 6,
            "hero": [
                22,
                37,
                32,
                3
            ]
        },
        "BInfo": {
            "name": "157-段",
            "zhanli": 9,
            "hero": [
                4,
                35,
                7,
                3
            ]
        },
        "shengfuList": [
            0,
            2,
            0,
            1,
            0,
            2
        ]
    },
    {
        "id": 277,
        "no": 90505,
        "AInfo": {
            "name": "129-旧城之下",
            "zhanli": 7,
            "hero": [
                22,
                9,
                2,
                6
            ]
        },
        "BInfo": {
            "name": "149-灰企鹅呆瓜",
            "zhanli": 6,
            "hero": [
                5,
                38,
                41,
                11
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 278,
        "no": 90506,
        "AInfo": {
            "name": "148-请叫我阿奎",
            "zhanli": 5,
            "hero": [
                38,
                29,
                40,
                34
            ]
        },
        "BInfo": {
            "name": "157-段",
            "zhanli": 9,
            "hero": [
                4,
                35,
                7,
                3
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 279,
        "no": 90507,
        "AInfo": {
            "name": "149-灰企鹅呆瓜",
            "zhanli": 6,
            "hero": [
                5,
                38,
                41,
                11
            ]
        },
        "BInfo": {
            "name": "148-请叫我阿奎",
            "zhanli": 5,
            "hero": [
                38,
                29,
                40,
                34
            ]
        },
        "shengfuList": [
            0,
            1,
            0,
            2,
            0,
            2,
            0
        ]
    },
    {
        "id": 280,
        "no": 90508,
        "AInfo": {
            "name": "129-旧城之下",
            "zhanli": 7,
            "hero": [
                22,
                9,
                2,
                6
            ]
        },
        "BInfo": {
            "name": "157-段",
            "zhanli": 9,
            "hero": [
                4,
                35,
                7,
                3
            ]
        },
        "shengfuList": [
            1,
            2,
            1,
            2,
            1,
            1,
            1
        ]
    },
    {
        "id": 281,
        "no": 90601,
        "AInfo": {
            "name": "166-阿白",
            "zhanli": 5,
            "hero": [
                36,
                10,
                9,
                2
            ]
        },
        "BInfo": {
            "name": "191-理解力",
            "zhanli": 5,
            "hero": [
                6,
                13,
                37,
                22
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 282,
        "no": 90602,
        "AInfo": {
            "name": "166-mr",
            "zhanli": 4,
            "hero": [
                6,
                22,
                2,
                37
            ]
        },
        "BInfo": {
            "name": "165-龟龟强啊",
            "zhanli": 4,
            "hero": [
                9,
                36,
                34,
                2
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 283,
        "no": 90603,
        "AInfo": {
            "name": "184-吾魂因土",
            "zhanli": 4,
            "hero": [
                38,
                29,
                36,
                34
            ]
        },
        "BInfo": {
            "name": "170-阿源",
            "zhanli": 9,
            "hero": [
                4,
                35,
                7,
                3
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 284,
        "no": 90604,
        "AInfo": {
            "name": "166-顾圆（水貂兔",
            "zhanli": 5,
            "hero": [
                13,
                6,
                39,
                22
            ]
        },
        "BInfo": {
            "name": "190-神秘人物",
            "zhanli": 5,
            "hero": [
                6,
                13,
                37,
                22
            ]
        },
        "shengfuList": [
            1,
            1,
            2,
            1,
            2,
            2,
            2,
            2
        ]
    },
    {
        "id": 285,
        "no": 90605,
        "AInfo": {
            "name": "166-阿白",
            "zhanli": 5,
            "hero": [
                36,
                10,
                9,
                2
            ]
        },
        "BInfo": {
            "name": "166-mr",
            "zhanli": 4,
            "hero": [
                6,
                22,
                2,
                37
            ]
        },
        "shengfuList": [
            2,
            1,
            2,
            1,
            1,
            1,
            1
        ]
    },
    {
        "id": 286,
        "no": 90606,
        "AInfo": {
            "name": "170-阿源",
            "zhanli": 9,
            "hero": [
                4,
                35,
                7,
                3
            ]
        },
        "BInfo": {
            "name": "190-神秘人物",
            "zhanli": 5,
            "hero": [
                6,
                13,
                37,
                22
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 287,
        "no": 90607,
        "AInfo": {
            "name": "166-mr",
            "zhanli": 4,
            "hero": [
                6,
                22,
                2,
                37
            ]
        },
        "BInfo": {
            "name": "170-阿源",
            "zhanli": 9,
            "hero": [
                4,
                35,
                7,
                3
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 288,
        "no": 90608,
        "AInfo": {
            "name": "166-阿白",
            "zhanli": 5,
            "hero": [
                36,
                10,
                9,
                2
            ]
        },
        "BInfo": {
            "name": "190-神秘人物",
            "zhanli": 5,
            "hero": [
                6,
                13,
                37,
                22
            ]
        },
        "shengfuList": [
            1,
            1,
            1,
            1,
            1
        ]
    },
    {
        "id": 289,
        "no": 90701,
        "AInfo": {
            "name": "200-黑曜",
            "zhanli": 4,
            "hero": [
                2,
                22,
                37,
                30
            ]
        },
        "BInfo": {
            "name": "204-袁骏",
            "zhanli": 5,
            "hero": [
                22,
                30,
                2,
                37
            ]
        },
        "shengfuList": [
            2,
            1,
            2,
            2,
            1,
            2,
            1,
            2
        ]
    },
    {
        "id": 290,
        "no": 90702,
        "AInfo": {
            "name": "194-Dang",
            "zhanli": 4,
            "hero": [
                30,
                2,
                22,
                6
            ]
        },
        "BInfo": {
            "name": "208-杀破猪",
            "zhanli": 5,
            "hero": [
                22,
                30,
                2,
                37
            ]
        },
        "shengfuList": [
            0,
            1,
            1,
            2,
            0,
            1,
            1,
            2,
            0
        ]
    },
    {
        "id": 291,
        "no": 90703,
        "AInfo": {
            "name": "193-渡",
            "zhanli": 5,
            "hero": [
                16,
                11,
                17,
                3
            ]
        },
        "BInfo": {
            "name": "206-电量不足",
            "zhanli": 7,
            "hero": [
                3,
                11,
                29,
                25
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 292,
        "no": 90704,
        "AInfo": {
            "name": "200-镇魂 CSI",
            "zhanli": 8,
            "hero": [
                25,
                3,
                34,
                36
            ]
        },
        "BInfo": {
            "name": "193-泡泡跑得快",
            "zhanli": 4,
            "hero": [
                16,
                11,
                17,
                3
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 293,
        "no": 90705,
        "AInfo": {
            "name": "204-袁骏",
            "zhanli": 5,
            "hero": [
                22,
                30,
                2,
                37
            ]
        },
        "BInfo": {
            "name": "208-杀破猪",
            "zhanli": 5,
            "hero": [
                22,
                30,
                2,
                37
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 294,
        "no": 90706,
        "AInfo": {
            "name": "206-电量不足",
            "zhanli": 7,
            "hero": [
                3,
                11,
                29,
                25
            ]
        },
        "BInfo": {
            "name": "200-镇魂 CSI",
            "zhanli": 8,
            "hero": [
                25,
                3,
                34,
                36
            ]
        },
        "shengfuList": [
            0,
            2,
            1,
            1,
            0,
            1,
            2,
            1
        ]
    },
    {
        "id": 295,
        "no": 90707,
        "AInfo": {
            "name": "204-袁骏",
            "zhanli": 5,
            "hero": [
                22,
                30,
                2,
                37
            ]
        },
        "BInfo": {
            "name": "200-镇魂 CSI",
            "zhanli": 8,
            "hero": [
                25,
                3,
                34,
                36
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 296,
        "no": 90708,
        "AInfo": {
            "name": "208-杀破猪",
            "zhanli": 5,
            "hero": [
                22,
                30,
                2,
                37
            ]
        },
        "BInfo": {
            "name": "206-电量不足",
            "zhanli": 7,
            "hero": [
                3,
                11,
                29,
                25
            ]
        },
        "shengfuList": [
            2,
            1,
            2,
            0,
            1,
            2,
            2
        ]
    },
    {
        "id": 297,
        "no": 90801,
        "AInfo": {
            "name": "230-Tong（乱舞夜樱）",
            "zhanli": 7,
            "hero": [
                3,
                5,
                11,
                41
            ]
        },
        "BInfo": {
            "name": "235-飔飈飧",
            "zhanli": 4,
            "hero": [
                34,
                3,
                40,
                17
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 298,
        "no": 90802,
        "AInfo": {
            "name": "242-Prul",
            "zhanli": 4,
            "hero": [
                4,
                35,
                7,
                33
            ]
        },
        "BInfo": {
            "name": "238-TKCiVi（夜风）",
            "zhanli": 5,
            "hero": [
                37,
                32,
                3,
                22
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 299,
        "no": 90803,
        "AInfo": {
            "name": "232-不是我鸭",
            "zhanli": 4,
            "hero": [
                22,
                2,
                37,
                30
            ]
        },
        "BInfo": {
            "name": "234-湖北中和信合",
            "zhanli": 9,
            "hero": [
                4,
                7,
                3,
                35
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 300,
        "no": 90804,
        "AInfo": {
            "name": "232-三火",
            "zhanli": 4,
            "hero": [
                22,
                2,
                30,
                37
            ]
        },
        "BInfo": {
            "name": "253-余月",
            "zhanli": 6,
            "hero": [
                5,
                41,
                13,
                1
            ]
        },
        "shengfuList": [
            0,
            1,
            1,
            0,
            0,
            1,
            2,
            0
        ]
    },
    {
        "id": 301,
        "no": 90805,
        "AInfo": {
            "name": "230-Tong（乱舞夜樱）",
            "zhanli": 7,
            "hero": [
                3,
                5,
                11,
                41
            ]
        },
        "BInfo": {
            "name": "238-TKCiVi（夜风）",
            "zhanli": 5,
            "hero": [
                37,
                32,
                3,
                22
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 302,
        "no": 90806,
        "AInfo": {
            "name": "234-湖北中和信合",
            "zhanli": 9,
            "hero": [
                4,
                7,
                3,
                35
            ]
        },
        "BInfo": {
            "name": "253-余月",
            "zhanli": 6,
            "hero": [
                5,
                41,
                13,
                1
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 303,
        "no": 90807,
        "AInfo": {
            "name": "238-TKCiVi（夜风）",
            "zhanli": 5,
            "hero": [
                37,
                32,
                3,
                22
            ]
        },
        "BInfo": {
            "name": "253-余月",
            "zhanli": 6,
            "hero": [
                5,
                41,
                13,
                1
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 304,
        "no": 90808,
        "AInfo": {
            "name": "230-Tong（乱舞夜樱）",
            "zhanli": 7,
            "hero": [
                3,
                5,
                11,
                41
            ]
        },
        "BInfo": {
            "name": "234-湖北中和信合",
            "zhanli": 9,
            "hero": [
                4,
                7,
                3,
                35
            ]
        },
        "shengfuList": [
            2,
            1,
            2,
            1,
            1,
            1,
            2,
            2,
            2
        ]
    },
    {
        "id": 305,
        "no": 90901,
        "AInfo": {
            "name": "263-Re.",
            "zhanli": 4,
            "hero": [
                2,
                22,
                6,
                37
            ]
        },
        "BInfo": {
            "name": "281-神14871...",
            "zhanli": 5,
            "hero": [
                1,
                5,
                41,
                13
            ]
        },
        "shengfuList": [
            1,
            2,
            2,
            2,
            1,
            2,
            2
        ]
    },
    {
        "id": 306,
        "no": 90902,
        "AInfo": {
            "name": "278-佳龙降临",
            "zhanli": 4,
            "hero": [
                40,
                22,
                30,
                39
            ]
        },
        "BInfo": {
            "name": "265-阿源",
            "zhanli": 8,
            "hero": [
                3,
                37,
                6,
                32
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 307,
        "no": 90903,
        "AInfo": {
            "name": "262-陈炜鹏",
            "zhanli": 7,
            "hero": [
                29,
                3,
                34,
                36
            ]
        },
        "BInfo": {
            "name": "265-凤凰涅槃",
            "zhanli": 5,
            "hero": [
                5,
                7,
                1,
                21
            ]
        },
        "shengfuList": [
            0,
            0,
            2,
            2,
            0,
            0,
            1
        ]
    },
    {
        "id": 308,
        "no": 90904,
        "AInfo": {
            "name": "277-夜の微凉",
            "zhanli": 4,
            "hero": [
                22,
                2,
                37,
                30
            ]
        },
        "BInfo": {
            "name": "281-太阳出来去爬",
            "zhanli": 6,
            "hero": [
                5,
                3,
                41,
                1
            ]
        },
        "shengfuList": [
            0,
            1,
            0,
            0,
            0,
            2
        ]
    },
    {
        "id": 309,
        "no": 90905,
        "AInfo": {
            "name": "281-神14871...",
            "zhanli": 5,
            "hero": [
                1,
                5,
                41,
                13
            ]
        },
        "BInfo": {
            "name": "265-阿源",
            "zhanli": 8,
            "hero": [
                3,
                37,
                6,
                32
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 310,
        "no": 90906,
        "AInfo": {
            "name": "262-陈炜鹏",
            "zhanli": 7,
            "hero": [
                29,
                3,
                34,
                36
            ]
        },
        "BInfo": {
            "name": "281-太阳出来去爬",
            "zhanli": 6,
            "hero": [
                5,
                3,
                41,
                1
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 311,
        "no": 90907,
        "AInfo": {
            "name": "281-神14871...",
            "zhanli": 5,
            "hero": [
                1,
                5,
                41,
                13
            ]
        },
        "BInfo": {
            "name": "281-太阳出来去爬",
            "zhanli": 6,
            "hero": [
                5,
                3,
                41,
                1
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 312,
        "no": 90908,
        "AInfo": {
            "name": "265-阿源",
            "zhanli": 8,
            "hero": [
                3,
                37,
                6,
                32
            ]
        },
        "BInfo": {
            "name": "262-陈炜鹏",
            "zhanli": 7,
            "hero": [
                29,
                3,
                34,
                36
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 313,
        "no": 91001,
        "AInfo": {
            "name": "292-舒适圈",
            "zhanli": 6,
            "hero": [
                4,
                33,
                7,
                35
            ]
        },
        "BInfo": {
            "name": "318-糯米糍滋",
            "zhanli": 6,
            "hero": [
                6,
                13,
                5,
                4
            ]
        },
        "shengfuList": [
            1,
            1,
            2,
            0,
            1,
            2,
            2,
            0,
            1
        ]
    },
    {
        "id": 314,
        "no": 91002,
        "AInfo": {
            "name": "311-大黑鱼",
            "zhanli": 5,
            "hero": [
                2,
                39,
                30,
                22
            ]
        },
        "BInfo": {
            "name": "303-徐yang",
            "zhanli": 5,
            "hero": [
                3,
                40,
                34,
                36
            ]
        },
        "shengfuList": [
            0
        ]
    },
    {
        "id": 315,
        "no": 91003,
        "AInfo": {
            "name": "319-十九",
            "zhanli": 5,
            "hero": [
                41,
                5,
                11,
                4
            ]
        },
        "BInfo": {
            "name": "320-马甲",
            "zhanli": 6,
            "hero": [
                37,
                2,
                22,
                30
            ]
        },
        "shengfuList": [
            0,
            2,
            2,
            1,
            0,
            1,
            1,
            1,
            0
        ]
    },
    {
        "id": 316,
        "no": 91004,
        "AInfo": {
            "name": "296-听故事的人",
            "zhanli": 4,
            "hero": [
                32,
                37,
                22,
                3
            ]
        },
        "BInfo": {
            "name": "318-咒法巨犟格罗",
            "zhanli": 5,
            "hero": [
                4,
                7,
                17,
                3
            ]
        },
        "shengfuList": [
            1,
            2,
            1,
            0,
            2,
            2,
            2,
            0,
            2
        ]
    },
    {
        "id": 317,
        "no": 91005,
        "AInfo": {
            "name": "292-舒适圈",
            "zhanli": 6,
            "hero": [
                4,
                33,
                7,
                35
            ]
        },
        "BInfo": {
            "name": "311-大黑鱼",
            "zhanli": 5,
            "hero": [
                2,
                39,
                30,
                22
            ]
        },
        "shengfuList": [
            2,
            0,
            2,
            1,
            1,
            0,
            1
        ]
    },
    {
        "id": 318,
        "no": 91006,
        "AInfo": {
            "name": "320-马甲",
            "zhanli": 6,
            "hero": [
                37,
                2,
                22,
                30
            ]
        },
        "BInfo": {
            "name": "318-咒法巨犟格罗",
            "zhanli": 5,
            "hero": [
                4,
                7,
                17,
                3
            ]
        },
        "shengfuList": [
            2,
            1,
            1,
            2,
            1,
            1,
            2,
            1
        ]
    },
    {
        "id": 319,
        "no": 91007,
        "AInfo": {
            "name": "311-大黑鱼",
            "zhanli": 5,
            "hero": [
                2,
                39,
                30,
                22
            ]
        },
        "BInfo": {
            "name": "318-咒法巨犟格罗",
            "zhanli": 5,
            "hero": [
                4,
                7,
                17,
                3
            ]
        },
        "shengfuList": [
            2,
            0,
            0,
            0,
            2,
            0,
            0,
            0,
            2
        ]
    },
    {
        "id": 320,
        "no": 91008,
        "AInfo": {
            "name": "292-舒适圈",
            "zhanli": 6,
            "hero": [
                4,
                33,
                7,
                35
            ]
        },
        "BInfo": {
            "name": "320-马甲",
            "zhanli": 6,
            "hero": [
                37,
                2,
                22,
                30
            ]
        },
        "shengfuList": [
            2,
            2,
            1,
            1,
            1,
            1,
            1
        ]
    },
    {
        "id": 321,
        "no": 91101,
        "AInfo": {
            "name": "337-小趴菜",
            "zhanli": 6,
            "hero": [
                38,
                4,
                29,
                41
            ]
        },
        "BInfo": {
            "name": "346-巴基大神",
            "zhanli": 5,
            "hero": [
                28,
                39,
                22,
                37
            ]
        },
        "shengfuList": [
            0,
            0,
            2,
            0,
            0,
            0
        ]
    },
    {
        "id": 322,
        "no": 91102,
        "AInfo": {
            "name": "337-Luo",
            "zhanli": 6,
            "hero": [
                4,
                5,
                11,
                41
            ]
        },
        "BInfo": {
            "name": "333-心殇",
            "zhanli": 4,
            "hero": [
                2,
                22,
                30,
                39
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 323,
        "no": 91103,
        "AInfo": {
            "name": "340-海夜浪涛涛",
            "zhanli": 4,
            "hero": [
                1,
                13,
                41,
                5
            ]
        },
        "BInfo": {
            "name": "336-药膳粥",
            "zhanli": 7,
            "hero": [
                5,
                3,
                41,
                11
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 324,
        "no": 91104,
        "AInfo": {
            "name": "330-小凯",
            "zhanli": 7,
            "hero": [
                3,
                34,
                29,
                40
            ]
        },
        "BInfo": {
            "name": "349-游乐园",
            "zhanli": 6,
            "hero": [
                11,
                5,
                41,
                4
            ]
        },
        "shengfuList": [
            0,
            1,
            1,
            2,
            0,
            2,
            1
        ]
    },
    {
        "id": 325,
        "no": 91105,
        "AInfo": {
            "name": "337-小趴菜",
            "zhanli": 6,
            "hero": [
                38,
                4,
                29,
                41
            ]
        },
        "BInfo": {
            "name": "337-Luo",
            "zhanli": 6,
            "hero": [
                4,
                5,
                11,
                41
            ]
        },
        "shengfuList": [
            2,
            0,
            2,
            0,
            1,
            0
        ]
    },
    {
        "id": 326,
        "no": 91106,
        "AInfo": {
            "name": "336-药膳粥",
            "zhanli": 7,
            "hero": [
                5,
                3,
                41,
                11
            ]
        },
        "BInfo": {
            "name": "330-小凯",
            "zhanli": 7,
            "hero": [
                3,
                34,
                29,
                40
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 327,
        "no": 91107,
        "AInfo": {
            "name": "337-小趴菜",
            "zhanli": 6,
            "hero": [
                38,
                4,
                29,
                41
            ]
        },
        "BInfo": {
            "name": "336-药膳粥",
            "zhanli": 7,
            "hero": [
                5,
                3,
                41,
                11
            ]
        },
        "shengfuList": [
            1,
            1,
            1,
            2,
            1,
            2,
            2,
            1
        ]
    },
    {
        "id": 328,
        "no": 91108,
        "AInfo": {
            "name": "337-Luo",
            "zhanli": 6,
            "hero": [
                4,
                5,
                11,
                41
            ]
        },
        "BInfo": {
            "name": "330-小凯",
            "zhanli": 7,
            "hero": [
                3,
                34,
                29,
                40
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 329,
        "no": 91201,
        "AInfo": {
            "name": "354-无话说到没话说",
            "zhanli": 7,
            "hero": [
                4,
                41,
                5,
                11
            ]
        },
        "BInfo": {
            "name": "353-善靍",
            "zhanli": 5,
            "hero": [
                2,
                22,
                37,
                30
            ]
        },
        "shengfuList": [
            1,
            2,
            0,
            0,
            1,
            1
        ]
    },
    {
        "id": 330,
        "no": 91202,
        "AInfo": {
            "name": "354-洎信",
            "zhanli": 5,
            "hero": [
                22,
                2,
                6,
                37
            ]
        },
        "BInfo": {
            "name": "354-矢",
            "zhanli": 4,
            "hero": [
                37,
                22,
                2,
                9
            ]
        },
        "shengfuList": [
            2,
            2,
            0,
            0,
            1,
            2,
            0,
            0
        ]
    },
    {
        "id": 331,
        "no": 91203,
        "AInfo": {
            "name": "353-善霭",
            "zhanli": 6,
            "hero": [
                3,
                11,
                4,
                17
            ]
        },
        "BInfo": {
            "name": "354-柴腾凯",
            "zhanli": 6,
            "hero": [
                5,
                1,
                41,
                11
            ]
        },
        "shengfuList": [
            1,
            1,
            0,
            1,
            1,
            1
        ]
    },
    {
        "id": 332,
        "no": 91204,
        "AInfo": {
            "name": "354-sky",
            "zhanli": 5,
            "hero": [
                5,
                41,
                1,
                11
            ]
        },
        "BInfo": {
            "name": "363-带给人们幸福",
            "zhanli": 4,
            "hero": [
                22,
                5,
                41,
                2
            ]
        },
        "shengfuList": [
            0,
            1,
            1,
            0,
            0
        ]
    },
    {
        "id": 333,
        "no": 91205,
        "AInfo": {
            "name": "354-无话说到没话说",
            "zhanli": 7,
            "hero": [
                4,
                41,
                5,
                11
            ]
        },
        "BInfo": {
            "name": "354-洎信",
            "zhanli": 5,
            "hero": [
                22,
                2,
                6,
                37
            ]
        },
        "shengfuList": [
            1,
            1,
            1,
            1,
            1
        ]
    },
    {
        "id": 334,
        "no": 91206,
        "AInfo": {
            "name": "353-善霭",
            "zhanli": 6,
            "hero": [
                3,
                11,
                4,
                17
            ]
        },
        "BInfo": {
            "name": "354-sky",
            "zhanli": 5,
            "hero": [
                5,
                41,
                1,
                11
            ]
        },
        "shengfuList": [
            2,
            2,
            1,
            1,
            2,
            1,
            1,
            1
        ]
    },
    {
        "id": 335,
        "no": 91207,
        "AInfo": {
            "name": "354-洎信",
            "zhanli": 5,
            "hero": [
                22,
                2,
                6,
                37
            ]
        },
        "BInfo": {
            "name": "354-sky",
            "zhanli": 5,
            "hero": [
                5,
                41,
                1,
                11
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 336,
        "no": 91208,
        "AInfo": {
            "name": "354-无话说到没话说",
            "zhanli": 7,
            "hero": [
                4,
                41,
                5,
                11
            ]
        },
        "BInfo": {
            "name": "353-善靍",
            "zhanli": 5,
            "hero": [
                2,
                22,
                37,
                30
            ]
        },
        "shengfuList": [
            2,
            2,
            1,
            2,
            2,
            1,
            1,
            2
        ]
    },
    {
        "id": 337,
        "no": 91301,
        "AInfo": {
            "name": "385-WO笑笑",
            "zhanli": 6,
            "hero": [
                5,
                4,
                41,
                11
            ]
        },
        "BInfo": {
            "name": "398-一只奶黄包",
            "zhanli": 8,
            "hero": [
                3,
                29,
                37,
                40
            ]
        },
        "shengfuList": [
            1,
            1,
            2,
            2,
            2,
            2,
            1,
            2
        ]
    },
    {
        "id": 338,
        "no": 91302,
        "AInfo": {
            "name": "385-Grain",
            "zhanli": 3,
            "hero": [
                30,
                22,
                2,
                6
            ]
        },
        "BInfo": {
            "name": "393-一轮明月",
            "zhanli": 8,
            "hero": [
                29,
                40,
                34,
                3
            ]
        },
        "shengfuList": [
            0,
            1,
            0,
            0,
            0,
            1,
            0
        ]
    },
    {
        "id": 339,
        "no": 91303,
        "AInfo": {
            "name": "407-舞彩的世界",
            "zhanli": 4,
            "hero": [
                6,
                40,
                30,
                22
            ]
        },
        "BInfo": {
            "name": "397-独眼king",
            "zhanli": 7,
            "hero": [
                28,
                11,
                4,
                39
            ]
        },
        "shengfuList": [
            0,
            1,
            0,
            0,
            0,
            1,
            0
        ]
    },
    {
        "id": 340,
        "no": 91304,
        "AInfo": {
            "name": "385-微笑",
            "zhanli": 6,
            "hero": [
                5,
                38,
                41,
                11
            ]
        },
        "BInfo": {
            "name": "413-再氪亿点点",
            "zhanli": 4,
            "hero": [
                36,
                9,
                29,
                34
            ]
        },
        "shengfuList": [
            0,
            2,
            0,
            1,
            0,
            2,
            0
        ]
    },
    {
        "id": 341,
        "no": 91305,
        "AInfo": {
            "name": "398-一只奶黄包",
            "zhanli": 8,
            "hero": [
                3,
                29,
                37,
                40
            ]
        },
        "BInfo": {
            "name": "393-一轮明月",
            "zhanli": 8,
            "hero": [
                29,
                41,
                34,
                3
            ]
        },
        "shengfuList": [
            1,
            2,
            2,
            2,
            1,
            1,
            1,
            2,
            1
        ]
    },
    {
        "id": 342,
        "no": 91306,
        "AInfo": {
            "name": "397-独眼king",
            "zhanli": 7,
            "hero": [
                28,
                11,
                4,
                39
            ]
        },
        "BInfo": {
            "name": "385-微笑",
            "zhanli": 6,
            "hero": [
                5,
                38,
                41,
                11
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 343,
        "no": 91307,
        "AInfo": {
            "name": "393-一轮明月",
            "zhanli": 8,
            "hero": [
                29,
                41,
                34,
                3
            ]
        },
        "BInfo": {
            "name": "385-微笑",
            "zhanli": 6,
            "hero": [
                5,
                38,
                41,
                11
            ]
        },
        "shengfuList": [
            2,
            1,
            0,
            0,
            1,
            2,
            0
        ]
    },
    {
        "id": 344,
        "no": 91308,
        "AInfo": {
            "name": "398-一只奶黄包",
            "zhanli": 8,
            "hero": [
                3,
                29,
                37,
                40
            ]
        },
        "BInfo": {
            "name": "397-独眼king",
            "zhanli": 7,
            "hero": [
                28,
                11,
                4,
                39
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 345,
        "no": 91401,
        "AInfo": {
            "name": "418-洛",
            "zhanli": 7,
            "hero": [
                7,
                3,
                4,
                29
            ]
        },
        "BInfo": {
            "name": "441-虾仁",
            "zhanli": 3,
            "hero": [
                30,
                22,
                2,
                6
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 346,
        "no": 91402,
        "AInfo": {
            "name": "434-徐乐",
            "zhanli": 3,
            "hero": [
                37,
                2,
                22,
                30
            ]
        },
        "BInfo": {
            "name": "417-建峰",
            "zhanli": 4,
            "hero": [
                3,
                25,
                36,
                34
            ]
        },
        "shengfuList": [
            0
        ]
    },
    {
        "id": 347,
        "no": 91403,
        "AInfo": {
            "name": "417-岁寒",
            "zhanli": 5,
            "hero": [
                5,
                41,
                13,
                1
            ]
        },
        "BInfo": {
            "name": "436-苏幕",
            "zhanli": 4,
            "hero": [
                26,
                39,
                18,
                31
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 348,
        "no": 91404,
        "AInfo": {
            "name": "418-想要猫爬架",
            "zhanli": 8,
            "hero": [
                5,
                41,
                4,
                1
            ]
        },
        "BInfo": {
            "name": "441-邱阳",
            "zhanli": 5,
            "hero": [
                5,
                41,
                4,
                11
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 349,
        "no": 91405,
        "AInfo": {
            "name": "418-洛",
            "zhanli": 7,
            "hero": [
                7,
                3,
                4,
                29
            ]
        },
        "BInfo": {
            "name": "417-建峰",
            "zhanli": 4,
            "hero": [
                3,
                25,
                36,
                34
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 350,
        "no": 91406,
        "AInfo": {
            "name": "417-岁寒",
            "zhanli": 5,
            "hero": [
                5,
                41,
                13,
                1
            ]
        },
        "BInfo": {
            "name": "418-想要猫爬架",
            "zhanli": 8,
            "hero": [
                5,
                41,
                4,
                1
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 351,
        "no": 91407,
        "AInfo": {
            "name": "417-建峰",
            "zhanli": 4,
            "hero": [
                3,
                25,
                36,
                34
            ]
        },
        "BInfo": {
            "name": "417-岁寒",
            "zhanli": 5,
            "hero": [
                5,
                41,
                13,
                1
            ]
        },
        "shengfuList": [
            2,
            2,
            0,
            0,
            1,
            1,
            0
        ]
    },
    {
        "id": 352,
        "no": 91408,
        "AInfo": {
            "name": "418-洛",
            "zhanli": 7,
            "hero": [
                7,
                3,
                4,
                29
            ]
        },
        "BInfo": {
            "name": "418-想要猫爬架",
            "zhanli": 8,
            "hero": [
                5,
                41,
                4,
                1
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 353,
        "no": 91501,
        "AInfo": {
            "name": "467-小助手",
            "zhanli": 4,
            "hero": [
                30,
                40,
                36,
                34
            ]
        },
        "BInfo": {
            "name": "450-猛猪突进",
            "zhanli": 4,
            "hero": [
                3,
                34,
                40,
                36
            ]
        },
        "shengfuList": [
            2,
            0,
            2,
            2,
            1,
            0,
            2,
            2
        ]
    },
    {
        "id": 354,
        "no": 91502,
        "AInfo": {
            "name": "468-9527",
            "zhanli": 6,
            "hero": [
                5,
                41,
                38,
                11
            ]
        },
        "BInfo": {
            "name": "458-异界淘金者",
            "zhanli": 5,
            "hero": [
                32,
                11,
                17,
                3
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 355,
        "no": 91503,
        "AInfo": {
            "name": "449-肥太狼",
            "zhanli": 3,
            "hero": [
                14,
                29,
                38,
                34
            ]
        },
        "BInfo": {
            "name": "458-入眼",
            "zhanli": 5,
            "hero": [
                2,
                6,
                22,
                39
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 356,
        "no": 91504,
        "AInfo": {
            "name": "449-星星之神",
            "zhanli": 5,
            "hero": [
                5,
                41,
                4,
                11
            ]
        },
        "BInfo": {
            "name": "475-随便",
            "zhanli": 3,
            "hero": [
                35,
                4,
                7,
                33
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 357,
        "no": 91505,
        "AInfo": {
            "name": "450-猛猪突进",
            "zhanli": 4,
            "hero": [
                3,
                34,
                40,
                36
            ]
        },
        "BInfo": {
            "name": "468-9527",
            "zhanli": 6,
            "hero": [
                5,
                41,
                38,
                11
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 358,
        "no": 91506,
        "AInfo": {
            "name": "458-入眼",
            "zhanli": 5,
            "hero": [
                2,
                6,
                22,
                39
            ]
        },
        "BInfo": {
            "name": "449-星星之神",
            "zhanli": 5,
            "hero": [
                5,
                41,
                4,
                11
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 359,
        "no": 91507,
        "AInfo": {
            "name": "450-猛猪突进",
            "zhanli": 4,
            "hero": [
                3,
                34,
                40,
                36
            ]
        },
        "BInfo": {
            "name": "449-星星之神",
            "zhanli": 5,
            "hero": [
                5,
                41,
                4,
                11
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 360,
        "no": 91508,
        "AInfo": {
            "name": "468-9527",
            "zhanli": 6,
            "hero": [
                5,
                41,
                38,
                11
            ]
        },
        "BInfo": {
            "name": "458-入眼",
            "zhanli": 5,
            "hero": [
                2,
                6,
                22,
                39
            ]
        },
        "shengfuList": [
            2,
            1,
            1,
            1,
            2,
            2,
            2,
            2
        ]
    },
    {
        "id": 361,
        "no": 100101,
        "AInfo": {
            "name": "43-不如氪金",
            "zhanli": 6,
            "hero": [
                7,
                5,
                4,
                41
            ]
        },
        "BInfo": {
            "name": "64-。。。。。。",
            "zhanli": 7,
            "hero": [
                38,
                22,
                29,
                40
            ]
        },
        "shengfuList": [
            2,
            2,
            1,
            1,
            2,
            1,
            1,
            1
        ]
    },
    {
        "id": 362,
        "no": 100102,
        "AInfo": {
            "name": "11-桐人",
            "zhanli": 6,
            "hero": [
                30,
                2,
                6,
                22
            ]
        },
        "BInfo": {
            "name": "49-ZCY",
            "zhanli": 7,
            "hero": [
                33,
                7,
                4,
                17
            ]
        },
        "shengfuList": [
            1,
            2,
            2,
            1,
            2,
            2,
            2
        ]
    },
    {
        "id": 363,
        "no": 100103,
        "AInfo": {
            "name": "19-孙",
            "zhanli": 8,
            "hero": [
                41,
                13,
                5,
                30
            ]
        },
        "BInfo": {
            "name": "41-fat",
            "zhanli": 8,
            "hero": [
                38,
                4,
                5,
                41
            ]
        },
        "shengfuList": [
            1,
            1,
            1,
            2,
            2,
            1,
            1
        ]
    },
    {
        "id": 364,
        "no": 100104,
        "AInfo": {
            "name": "31-官洪江",
            "zhanli": 3,
            "hero": [
                22,
                30,
                3,
                39
            ]
        },
        "BInfo": {
            "name": "26-狗宁",
            "zhanli": 9,
            "hero": [
                7,
                4,
                33,
                17
            ]
        },
        "shengfuList": [
            2,
            0,
            1,
            0,
            2,
            0
        ]
    },
    {
        "id": 365,
        "no": 100105,
        "AInfo": {
            "name": "43-不如氪金",
            "zhanli": 6,
            "hero": [
                7,
                5,
                4,
                41
            ]
        },
        "BInfo": {
            "name": "49-ZCY",
            "zhanli": 7,
            "hero": [
                33,
                7,
                4,
                17
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 366,
        "no": 100106,
        "AInfo": {
            "name": "19-孙",
            "zhanli": 8,
            "hero": [
                41,
                13,
                5,
                30
            ]
        },
        "BInfo": {
            "name": "26-狗宁",
            "zhanli": 9,
            "hero": [
                7,
                4,
                33,
                17
            ]
        },
        "shengfuList": [
            2,
            2,
            2,
            2,
            2
        ]
    },
    {
        "id": 367,
        "no": 100107,
        "AInfo": {
            "name": "43-不如氪金",
            "zhanli": 6,
            "hero": [
                7,
                5,
                4,
                41
            ]
        },
        "BInfo": {
            "name": "19-孙",
            "zhanli": 8,
            "hero": [
                41,
                13,
                5,
                30
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 368,
        "no": 100108,
        "AInfo": {
            "name": "49-ZCY",
            "zhanli": 7,
            "hero": [
                33,
                7,
                4,
                17
            ]
        },
        "BInfo": {
            "name": "26-狗宁",
            "zhanli": 9,
            "hero": [
                7,
                4,
                33,
                17
            ]
        },
        "shengfuList": [
            2,
            1,
            1,
            1,
            2,
            2,
            1
        ]
    },
    {
        "id": 369,
        "no": 100201,
        "AInfo": {
            "name": "69-卓一塑业",
            "zhanli": 8,
            "hero": [
                5,
                4,
                13,
                41
            ]
        },
        "BInfo": {
            "name": "127-零六",
            "zhanli": 5,
            "hero": [
                9,
                36,
                29,
                34
            ]
        },
        "shengfuList": [
            2,
            2,
            0,
            0,
            2,
            1,
            0,
            0
        ]
    },
    {
        "id": 370,
        "no": 100202,
        "AInfo": {
            "name": "75-Luo",
            "zhanli": 6,
            "hero": [
                22,
                13,
                6,
                30
            ]
        },
        "BInfo": {
            "name": "119-逆光 逐",
            "zhanli": 6,
            "hero": [
                13,
                6,
                5,
                22
            ]
        },
        "shengfuList": [
            2,
            1,
            2,
            2,
            2,
            1,
            1,
            2
        ]
    },
    {
        "id": 371,
        "no": 100203,
        "AInfo": {
            "name": "69-伴宫星自",
            "zhanli": 9,
            "hero": [
                7,
                4,
                5,
                41
            ]
        },
        "BInfo": {
            "name": "110-九亿少女的梦",
            "zhanli": 7,
            "hero": [
                3,
                34,
                2,
                22
            ]
        },
        "shengfuList": [
            2,
            1,
            1,
            1,
            2,
            1,
            1
        ]
    },
    {
        "id": 372,
        "no": 100204,
        "AInfo": {
            "name": "83-行云流水",
            "zhanli": 7,
            "hero": [
                33,
                4,
                7,
                35
            ]
        },
        "BInfo": {
            "name": "117-不过须臾",
            "zhanli": 7,
            "hero": [
                3,
                20,
                25,
                16
            ]
        },
        "shengfuList": [
            0,
            2,
            1,
            2,
            0,
            1,
            2
        ]
    },
    {
        "id": 373,
        "no": 100205,
        "AInfo": {
            "name": "69-卓一塑业",
            "zhanli": 8,
            "hero": [
                5,
                4,
                13,
                41
            ]
        },
        "BInfo": {
            "name": "119-逆光 逐",
            "zhanli": 6,
            "hero": [
                13,
                6,
                5,
                22
            ]
        },
        "shengfuList": [
            1,
            1,
            2,
            1,
            1,
            1
        ]
    },
    {
        "id": 374,
        "no": 100206,
        "AInfo": {
            "name": "69-伴宫星自",
            "zhanli": 9,
            "hero": [
                7,
                4,
                5,
                41
            ]
        },
        "BInfo": {
            "name": "117-不过须臾",
            "zhanli": 7,
            "hero": [
                3,
                20,
                25,
                16
            ]
        },
        "shengfuList": [
            1,
            1,
            1,
            1,
            2,
            1
        ]
    },
    {
        "id": 375,
        "no": 100207,
        "AInfo": {
            "name": "119-逆光 逐",
            "zhanli": 6,
            "hero": [
                13,
                6,
                5,
                22
            ]
        },
        "BInfo": {
            "name": "117-不过须臾",
            "zhanli": 7,
            "hero": [
                3,
                20,
                25,
                16
            ]
        },
        "shengfuList": [
            2,
            2,
            2,
            1,
            2,
            2
        ]
    },
    {
        "id": 376,
        "no": 100208,
        "AInfo": {
            "name": "69-卓一塑业",
            "zhanli": 8,
            "hero": [
                5,
                4,
                13,
                41
            ]
        },
        "BInfo": {
            "name": "69-伴宫星自",
            "zhanli": 9,
            "hero": [
                7,
                4,
                5,
                41
            ]
        },
        "shengfuList": [
            1,
            2,
            2,
            1,
            2,
            1,
            2,
            1,
            1
        ]
    },
    {
        "id": 377,
        "no": 100301,
        "AInfo": {
            "name": "129-旧城之下",
            "zhanli": 7,
            "hero": [
                36,
                9,
                13,
                6
            ]
        },
        "BInfo": {
            "name": "191-理解力",
            "zhanli": 6,
            "hero": [
                13,
                6,
                22,
                37
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 378,
        "no": 100302,
        "AInfo": {
            "name": "166-阿白",
            "zhanli": 6,
            "hero": [
                36,
                2,
                9,
                10
            ]
        },
        "BInfo": {
            "name": "190-神秘人物",
            "zhanli": 5,
            "hero": [
                13,
                6,
                37,
                22
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 379,
        "no": 100303,
        "AInfo": {
            "name": "151-星空",
            "zhanli": 4,
            "hero": [
                38,
                29,
                34,
                36
            ]
        },
        "BInfo": {
            "name": "170-阿源",
            "zhanli": 9,
            "hero": [
                4,
                35,
                7,
                3
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 380,
        "no": 100304,
        "AInfo": {
            "name": "157-段",
            "zhanli": 9,
            "hero": [
                3,
                4,
                35,
                7
            ]
        },
        "BInfo": {
            "name": "166-顾圆（水貂兔",
            "zhanli": 5,
            "hero": [
                13,
                6,
                39,
                22
            ]
        },
        "shengfuList": [
            1,
            0,
            0,
            0,
            2,
            0
        ]
    },
    {
        "id": 381,
        "no": 100305,
        "AInfo": {
            "name": "129-旧城之下",
            "zhanli": 7,
            "hero": [
                36,
                9,
                13,
                6
            ]
        },
        "BInfo": {
            "name": "166-阿白",
            "zhanli": 6,
            "hero": [
                36,
                2,
                9,
                10
            ]
        },
        "shengfuList": [
            2,
            2,
            2,
            1,
            1,
            1,
            1,
            2,
            2
        ]
    },
    {
        "id": 382,
        "no": 100306,
        "AInfo": {
            "name": "170-阿源",
            "zhanli": 9,
            "hero": [
                4,
                35,
                7,
                3
            ]
        },
        "BInfo": {
            "name": "157-段",
            "zhanli": 9,
            "hero": [
                3,
                4,
                35,
                7
            ]
        },
        "shengfuList": [
            2,
            1,
            2,
            1,
            1,
            2,
            1,
            1
        ]
    },
    {
        "id": 383,
        "no": 100307,
        "AInfo": {
            "name": "129-旧城之下",
            "zhanli": 7,
            "hero": [
                36,
                9,
                13,
                6
            ]
        },
        "BInfo": {
            "name": "157-段",
            "zhanli": 9,
            "hero": [
                3,
                4,
                35,
                7
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 384,
        "no": 100308,
        "AInfo": {
            "name": "166-阿白",
            "zhanli": 6,
            "hero": [
                36,
                2,
                9,
                10
            ]
        },
        "BInfo": {
            "name": "170-阿源",
            "zhanli": 9,
            "hero": [
                4,
                35,
                7,
                3
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            1
        ]
    },
    {
        "id": 385,
        "no": 100401,
        "AInfo": {
            "name": "200-镇魂 CSI",
            "zhanli": 9,
            "hero": [
                3,
                34,
                36,
                25
            ]
        },
        "BInfo": {
            "name": "208-杀破猪",
            "zhanli": 6,
            "hero": [
                30,
                2,
                22,
                37
            ]
        },
        "shengfuList": [
            2,
            1,
            2,
            2,
            1,
            2,
            1,
            1,
            1
        ]
    },
    {
        "id": 386,
        "no": 100402,
        "AInfo": {
            "name": "206-电量不足",
            "zhanli": 7,
            "hero": [
                3,
                11,
                29,
                25
            ]
        },
        "BInfo": {
            "name": "194-On鸠",
            "zhanli": 4,
            "hero": [
                34,
                9,
                29,
                36
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 387,
        "no": 100403,
        "AInfo": {
            "name": "200-黑耀",
            "zhanli": 5,
            "hero": [
                22,
                2,
                37,
                6
            ]
        },
        "BInfo": {
            "name": "234-湖北中和信合",
            "zhanli": 9,
            "hero": [
                3,
                4,
                7,
                35
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 388,
        "no": 100404,
        "AInfo": {
            "name": "194-Dang",
            "zhanli": 4,
            "hero": [
                2,
                22,
                30,
                6
            ]
        },
        "BInfo": {
            "name": "230-乱舞夜樱",
            "zhanli": 7,
            "hero": [
                25,
                5,
                3,
                11
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 389,
        "no": 100405,
        "AInfo": {
            "name": "200-镇魂 CSI",
            "zhanli": 9,
            "hero": [
                3,
                34,
                36,
                25
            ]
        },
        "BInfo": {
            "name": "206-电量不足",
            "zhanli": 7,
            "hero": [
                3,
                11,
                29,
                25
            ]
        },
        "shengfuList": [
            2,
            2,
            2,
            1,
            1,
            1,
            2,
            1,
            1
        ]
    },
    {
        "id": 390,
        "no": 100406,
        "AInfo": {
            "name": "234-湖北中和信合",
            "zhanli": 9,
            "hero": [
                3,
                4,
                7,
                35
            ]
        },
        "BInfo": {
            "name": "230-乱舞夜樱",
            "zhanli": 7,
            "hero": [
                25,
                5,
                3,
                11
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 391,
        "no": 100407,
        "AInfo": {
            "name": "206-电量不足",
            "zhanli": 7,
            "hero": [
                3,
                11,
                29,
                25
            ]
        },
        "BInfo": {
            "name": "230-乱舞夜樱",
            "zhanli": 7,
            "hero": [
                25,
                5,
                3,
                11
            ]
        },
        "shengfuList": [
            2,
            2,
            1,
            2,
            1,
            2,
            2
        ]
    },
    {
        "id": 392,
        "no": 100408,
        "AInfo": {
            "name": "200-镇魂 CSI",
            "zhanli": 9,
            "hero": [
                3,
                34,
                36,
                25
            ]
        },
        "BInfo": {
            "name": "234-湖北中和信合",
            "zhanli": 9,
            "hero": [
                3,
                4,
                7,
                35
            ]
        },
        "shengfuList": [
            1,
            1,
            2,
            1,
            1,
            2,
            2,
            2,
            2
        ]
    },
    {
        "id": 393,
        "no": 100501,
        "AInfo": {
            "name": "262-陈炜鹏",
            "zhanli": 6,
            "hero": [
                3,
                34,
                29,
                36
            ]
        },
        "BInfo": {
            "name": "318-咒法巨犟格罗",
            "zhanli": 6,
            "hero": [
                7,
                4,
                35,
                38
            ]
        },
        "shengfuList": [
            2,
            2,
            1,
            0,
            1,
            2,
            2,
            0,
            2
        ]
    },
    {
        "id": 394,
        "no": 100502,
        "AInfo": {
            "name": "320-马甲",
            "zhanli": 5,
            "hero": [
                37,
                2,
                22,
                30
            ]
        },
        "BInfo": {
            "name": "311-大黑鱼",
            "zhanli": 5,
            "hero": [
                22,
                39,
                30,
                40
            ]
        },
        "shengfuList": [
            2,
            0,
            2,
            0,
            2,
            0,
            2
        ]
    },
    {
        "id": 395,
        "no": 100503,
        "AInfo": {
            "name": "277-橘子来了",
            "zhanli": 3,
            "hero": [
                8,
                2,
                10,
                42
            ]
        },
        "BInfo": {
            "name": "298-SXF",
            "zhanli": 5,
            "hero": [
                13,
                22,
                6,
                39
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 396,
        "no": 100504,
        "AInfo": {
            "name": "281-太阳出来去爬",
            "zhanli": 6,
            "hero": [
                5,
                3,
                41,
                1
            ]
        },
        "BInfo": {
            "name": "292-舒适圈",
            "zhanli": 6,
            "hero": [
                35,
                4,
                7,
                33
            ]
        },
        "shengfuList": [
            2,
            2,
            2,
            2,
            2
        ]
    },
    {
        "id": 397,
        "no": 100505,
        "AInfo": {
            "name": "318-咒法巨犟格罗",
            "zhanli": 6,
            "hero": [
                7,
                4,
                35,
                38
            ]
        },
        "BInfo": {
            "name": "311-大黑鱼",
            "zhanli": 5,
            "hero": [
                22,
                39,
                30,
                40
            ]
        },
        "shengfuList": [
            2,
            0,
            1,
            0,
            1,
            0,
            2,
            0,
            2
        ]
    },
    {
        "id": 398,
        "no": 100506,
        "AInfo": {
            "name": "298-SXF",
            "zhanli": 5,
            "hero": [
                13,
                22,
                6,
                39
            ]
        },
        "BInfo": {
            "name": "292-舒适圈",
            "zhanli": 6,
            "hero": [
                35,
                4,
                7,
                33
            ]
        },
        "shengfuList": [
            2,
            2,
            2,
            1,
            2,
            2
        ]
    },
    {
        "id": 399,
        "no": 100507,
        "AInfo": {
            "name": "318-咒法巨犟格罗",
            "zhanli": 6,
            "hero": [
                7,
                4,
                35,
                38
            ]
        },
        "BInfo": {
            "name": "298-SXF",
            "zhanli": 5,
            "hero": [
                13,
                22,
                6,
                39
            ]
        },
        "shengfuList": [
            2,
            2,
            2,
            2,
            1,
            1,
            2
        ]
    },
    {
        "id": 400,
        "no": 100508,
        "AInfo": {
            "name": "311-大黑鱼",
            "zhanli": 5,
            "hero": [
                22,
                39,
                30,
                40
            ]
        },
        "BInfo": {
            "name": "292-舒适圈",
            "zhanli": 6,
            "hero": [
                35,
                4,
                7,
                33
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 401,
        "no": 100601,
        "AInfo": {
            "name": "363-带给人们幸福",
            "zhanli": 5,
            "hero": [
                5,
                22,
                41,
                2
            ]
        },
        "BInfo": {
            "name": "354-洎信",
            "zhanli": 6,
            "hero": [
                37,
                6,
                32,
                22
            ]
        },
        "shengfuList": [
            2,
            2,
            2,
            0,
            1,
            1,
            2
        ]
    },
    {
        "id": 402,
        "no": 100602,
        "AInfo": {
            "name": "354-无语到没话说",
            "zhanli": 6,
            "hero": [
                5,
                4,
                41,
                11
            ]
        },
        "BInfo": {
            "name": "340-暗影",
            "zhanli": 5,
            "hero": [
                30,
                40,
                22,
                37
            ]
        },
        "shengfuList": [
            0,
            0,
            2,
            0,
            0,
            0
        ]
    },
    {
        "id": 403,
        "no": 100603,
        "AInfo": {
            "name": "337-入眼",
            "zhanli": 7,
            "hero": [
                4,
                5,
                11,
                41
            ]
        },
        "BInfo": {
            "name": "353-善霭",
            "zhanli": 5,
            "hero": [
                11,
                4,
                3,
                17
            ]
        },
        "shengfuList": [
            1,
            0,
            1,
            2,
            1,
            0
        ]
    },
    {
        "id": 404,
        "no": 100604,
        "AInfo": {
            "name": "337-入眼",
            "zhanli": 5,
            "hero": [
                38,
                4,
                29,
                41
            ]
        },
        "BInfo": {
            "name": "354-sky",
            "zhanli": 6,
            "hero": [
                5,
                41,
                11,
                1
            ]
        },
        "shengfuList": [
            2,
            0,
            2,
            2,
            1,
            0
        ]
    },
    {
        "id": 405,
        "no": 100605,
        "AInfo": {
            "name": "354-洎信",
            "zhanli": 6,
            "hero": [
                37,
                6,
                32,
                22
            ]
        },
        "BInfo": {
            "name": "354-无语到没话说",
            "zhanli": 6,
            "hero": [
                5,
                4,
                41,
                11
            ]
        },
        "shengfuList": [
            2,
            1,
            2,
            2,
            1,
            1,
            2,
            2
        ]
    },
    {
        "id": 406,
        "no": 100606,
        "AInfo": {
            "name": "337-入眼",
            "zhanli": 7,
            "hero": [
                4,
                5,
                11,
                41
            ]
        },
        "BInfo": {
            "name": "354-sky",
            "zhanli": 6,
            "hero": [
                5,
                41,
                11,
                1
            ]
        },
        "shengfuList": [
            2,
            1,
            2,
            1,
            2,
            1,
            2,
            1,
            1
        ]
    },
    {
        "id": 407,
        "no": 100607,
        "AInfo": {
            "name": "354-洎信",
            "zhanli": 6,
            "hero": [
                37,
                6,
                32,
                22
            ]
        },
        "BInfo": {
            "name": "354-sky",
            "zhanli": 6,
            "hero": [
                5,
                41,
                11,
                1
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 408,
        "no": 100608,
        "AInfo": {
            "name": "354-无语到没话说",
            "zhanli": 6,
            "hero": [
                5,
                4,
                41,
                11
            ]
        },
        "BInfo": {
            "name": "337-入眼",
            "zhanli": 7,
            "hero": [
                4,
                5,
                11,
                41
            ]
        },
        "shengfuList": [
            2,
            2,
            2,
            2,
            2
        ]
    },
    {
        "id": 409,
        "no": 100701,
        "AInfo": {
            "name": "395-Wesley",
            "zhanli": 5,
            "hero": [
                5,
                41,
                4,
                11
            ]
        },
        "BInfo": {
            "name": "397-独眼king",
            "zhanli": 7,
            "hero": [
                28,
                4,
                35,
                11
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 410,
        "no": 100702,
        "AInfo": {
            "name": "393-一轮明月",
            "zhanli": 8,
            "hero": [
                29,
                40,
                3,
                34
            ]
        },
        "BInfo": {
            "name": "413-再氪亿点点",
            "zhanli": 4,
            "hero": [
                34,
                9,
                36,
                29
            ]
        },
        "shengfuList": [
            1,
            1,
            0,
            0,
            2,
            2,
            0
        ]
    },
    {
        "id": 411,
        "no": 100703,
        "AInfo": {
            "name": "385-微笑",
            "zhanli": 6,
            "hero": [
                41,
                5,
                38,
                11
            ]
        },
        "BInfo": {
            "name": "418-想要猫爬架",
            "zhanli": 8,
            "hero": [
                5,
                41,
                4,
                1
            ]
        },
        "shengfuList": [
            1,
            1,
            2,
            0,
            2,
            1,
            1,
            0,
            2
        ]
    },
    {
        "id": 412,
        "no": 100704,
        "AInfo": {
            "name": "398-一只奶黄包",
            "zhanli": 7,
            "hero": [
                37,
                32,
                3,
                29
            ]
        },
        "BInfo": {
            "name": "418-恶势力",
            "zhanli": 7,
            "hero": [
                4,
                3,
                29,
                7
            ]
        },
        "shengfuList": [
            1,
            1,
            1,
            0,
            2,
            1,
            1
        ]
    },
    {
        "id": 413,
        "no": 100705,
        "AInfo": {
            "name": "397-独眼king",
            "zhanli": 7,
            "hero": [
                28,
                4,
                35,
                11
            ]
        },
        "BInfo": {
            "name": "393-一轮明月",
            "zhanli": 8,
            "hero": [
                29,
                40,
                3,
                34
            ]
        },
        "shengfuList": [
            1,
            1,
            0,
            0,
            2,
            1,
            0,
            0
        ]
    },
    {
        "id": 414,
        "no": 100706,
        "AInfo": {
            "name": "418-想要猫爬架",
            "zhanli": 8,
            "hero": [
                5,
                41,
                4,
                1
            ]
        },
        "BInfo": {
            "name": "398-一只奶黄包",
            "zhanli": 7,
            "hero": [
                37,
                32,
                3,
                29
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 415,
        "no": 100707,
        "AInfo": {
            "name": "397-独眼king",
            "zhanli": 7,
            "hero": [
                28,
                4,
                35,
                11
            ]
        },
        "BInfo": {
            "name": "418-想要猫爬架",
            "zhanli": 8,
            "hero": [
                5,
                41,
                4,
                1
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 416,
        "no": 100708,
        "AInfo": {
            "name": "393-一轮明月",
            "zhanli": 8,
            "hero": [
                29,
                40,
                3,
                34
            ]
        },
        "BInfo": {
            "name": "398-一只奶黄包",
            "zhanli": 7,
            "hero": [
                37,
                32,
                3,
                29
            ]
        },
        "shengfuList": [
            1,
            2,
            2,
            1,
            2,
            2,
            2
        ]
    },
    {
        "id": 417,
        "no": 100801,
        "AInfo": {
            "name": "450-猛猪突进",
            "zhanli": 4,
            "hero": [
                3,
                36,
                40,
                34
            ]
        },
        "BInfo": {
            "name": "481-王某某",
            "zhanli": 5,
            "hero": [
                5,
                11,
                4,
                41
            ]
        },
        "shengfuList": [
            1,
            0,
            0,
            0,
            2,
            0
        ]
    },
    {
        "id": 418,
        "no": 100802,
        "AInfo": {
            "name": "458-入眼",
            "zhanli": 5,
            "hero": [
                2,
                6,
                22,
                30
            ]
        },
        "BInfo": {
            "name": "475-随便",
            "zhanli": 4,
            "hero": [
                36,
                4,
                35,
                7
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 419,
        "no": 100803,
        "AInfo": {
            "name": "468-9527",
            "zhanli": 8,
            "hero": [
                5,
                41,
                4,
                38
            ]
        },
        "BInfo": {
            "name": "449-974577",
            "zhanli": 4,
            "hero": [
                9,
                29,
                36,
                34
            ]
        },
        "shengfuList": [
            1,
            2,
            0,
            0,
            2,
            0
        ]
    },
    {
        "id": 420,
        "no": 100804,
        "AInfo": {
            "name": "467-小助手",
            "zhanli": 4,
            "hero": [
                30,
                40,
                36,
                34
            ]
        },
        "BInfo": {
            "name": "481-有事语音",
            "zhanli": 6,
            "hero": [
                11,
                35,
                41,
                4
            ]
        },
        "shengfuList": [
            1,
            1,
            0,
            0,
            1,
            2,
            0,
            0
        ]
    },
    {
        "id": 421,
        "no": 100805,
        "AInfo": {
            "name": "481-王某某",
            "zhanli": 5,
            "hero": [
                5,
                11,
                4,
                41
            ]
        },
        "BInfo": {
            "name": "458-入眼",
            "zhanli": 5,
            "hero": [
                2,
                6,
                22,
                30
            ]
        },
        "shengfuList": [
            1,
            2,
            1,
            1,
            2,
            2,
            1,
            1
        ]
    },
    {
        "id": 422,
        "no": 100806,
        "AInfo": {
            "name": "468-9527",
            "zhanli": 8,
            "hero": [
                5,
                41,
                4,
                38
            ]
        },
        "BInfo": {
            "name": "481-有事语音",
            "zhanli": 6,
            "hero": [
                11,
                35,
                41,
                4
            ]
        },
        "shengfuList": [
            0,
            1,
            0,
            2,
            0,
            1
        ]
    },
    {
        "id": 423,
        "no": 100807,
        "AInfo": {
            "name": "458-入眼",
            "zhanli": 5,
            "hero": [
                2,
                6,
                22,
                30
            ]
        },
        "BInfo": {
            "name": "481-有事语音",
            "zhanli": 6,
            "hero": [
                11,
                35,
                41,
                4
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 424,
        "no": 100808,
        "AInfo": {
            "name": "481-王某某",
            "zhanli": 5,
            "hero": [
                5,
                11,
                4,
                41
            ]
        },
        "BInfo": {
            "name": "468-9527",
            "zhanli": 8,
            "hero": [
                5,
                41,
                4,
                38
            ]
        },
        "shengfuList": [
            2,
            0,
            2,
            1,
            2,
            0
        ]
    },
    {
        "id": 425,
        "no": 110101,
        "AInfo": {
            "name": "15-牧有寒",
            "zhanli": 0,
            "hero": [
                8,
                5,
                41,
                4
            ]
        },
        "BInfo": {
            "name": "26-异界-受害者",
            "zhanli": 0,
            "hero": [
                30,
                22,
                2,
                37
            ]
        },
        "shengfuList": [
            4,
            2,
            2,
            2,
            4
        ]
    },
    {
        "id": 426,
        "no": 110102,
        "AInfo": {
            "name": "21-无名",
            "zhanli": 0,
            "hero": [
                7,
                4,
                13,
                5
            ]
        },
        "BInfo": {
            "name": "27-罗昊",
            "zhanli": 0,
            "hero": [
                30,
                40,
                34,
                22
            ]
        },
        "shengfuList": [
            1,
            1,
            1,
            2,
            1,
            2,
            1
        ]
    },
    {
        "id": 427,
        "no": 110103,
        "AInfo": {
            "name": "27-热血战歌",
            "zhanli": 0,
            "hero": [
                3,
                36,
                34,
                40
            ]
        },
        "BInfo": {
            "name": "22-塔罗会愚者",
            "zhanli": 0,
            "hero": [
                7,
                27,
                30,
                40
            ]
        },
        "shengfuList": [
            2,
            1,
            1,
            1,
            1,
            1
        ]
    },
    {
        "id": 428,
        "no": 110104,
        "AInfo": {
            "name": "11-Stephe",
            "zhanli": 0,
            "hero": [
                3,
                34,
                14,
                36
            ]
        },
        "BInfo": {
            "name": "26-狗宁",
            "zhanli": 0,
            "hero": [
                7,
                4,
                33,
                35
            ]
        },
        "shengfuList": [
            4,
            4,
            4,
            4,
            4
        ]
    },
    {
        "id": 429,
        "no": 110105,
        "AInfo": {
            "name": "26-异界-受害者",
            "zhanli": 0,
            "hero": [
                30,
                22,
                2,
                37
            ]
        },
        "BInfo": {
            "name": "21-无名",
            "zhanli": 0,
            "hero": [
                7,
                4,
                13,
                5
            ]
        },
        "shengfuList": [
            4,
            2,
            1,
            4,
            4,
            2
        ]
    },
    {
        "id": 430,
        "no": 110106,
        "AInfo": {
            "name": "27-热血战歌",
            "zhanli": 0,
            "hero": [
                3,
                36,
                34,
                40
            ]
        },
        "BInfo": {
            "name": "26-狗宁",
            "zhanli": 0,
            "hero": [
                7,
                4,
                33,
                35
            ]
        },
        "shengfuList": [
            2,
            1,
            2,
            1,
            2,
            1,
            2,
            1,
            1
        ]
    },
    {
        "id": 431,
        "no": 110107,
        "AInfo": {
            "name": "26-异界-受害者",
            "zhanli": 0,
            "hero": [
                30,
                22,
                2,
                37
            ]
        },
        "BInfo": {
            "name": "26-狗宁",
            "zhanli": 0,
            "hero": [
                7,
                4,
                33,
                35
            ]
        },
        "shengfuList": [
            2,
            2,
            2,
            2,
            1,
            2
        ]
    },
    {
        "id": 432,
        "no": 110108,
        "AInfo": {
            "name": "21-无名",
            "zhanli": 0,
            "hero": [
                7,
                4,
                13,
                5
            ]
        },
        "BInfo": {
            "name": "27-热血战歌",
            "zhanli": 0,
            "hero": [
                3,
                36,
                34,
                40
            ]
        },
        "shengfuList": [
            1,
            1,
            2,
            2,
            2,
            1,
            1,
            1
        ]
    },
    {
        "id": 433,
        "no": 110201,
        "AInfo": {
            "name": "40-獬豸",
            "zhanli": 0,
            "hero": [
                9,
                2,
                22,
                37
            ]
        },
        "BInfo": {
            "name": "64-。。。。。。",
            "zhanli": 0,
            "hero": [
                38,
                22,
                40,
                29
            ]
        },
        "shengfuList": [
            4,
            1,
            1,
            4,
            4,
            2,
            1,
            4
        ]
    },
    {
        "id": 434,
        "no": 110202,
        "AInfo": {
            "name": "50-氪金真冤种",
            "zhanli": 0,
            "hero": [
                29,
                11,
                3,
                4
            ]
        },
        "BInfo": {
            "name": "43-闹笑话的绅士",
            "zhanli": 0,
            "hero": [
                3,
                4,
                35,
                7
            ]
        },
        "shengfuList": [
            4,
            4,
            3,
            3,
            4,
            4,
            3,
            3,
            3
        ]
    },
    {
        "id": 435,
        "no": 110203,
        "AInfo": {
            "name": "56-颜",
            "zhanli": 0,
            "hero": [
                34,
                32,
                3,
                17
            ]
        },
        "BInfo": {
            "name": "41-异界-淘金者",
            "zhanli": 0,
            "hero": [
                38,
                4,
                5,
                41
            ]
        },
        "shengfuList": [
            4,
            4,
            4,
            4,
            4
        ]
    },
    {
        "id": 436,
        "no": 110204,
        "AInfo": {
            "name": "49-ZCY",
            "zhanli": 0,
            "hero": [
                33,
                7,
                4,
                17
            ]
        },
        "BInfo": {
            "name": "46-教授",
            "zhanli": 0,
            "hero": [
                3,
                34,
                36,
                29
            ]
        },
        "shengfuList": [
            3,
            3,
            3,
            3,
            3
        ]
    },
    {
        "id": 437,
        "no": 110205,
        "AInfo": {
            "name": "64-。。。。。。",
            "zhanli": 0,
            "hero": [
                38,
                22,
                40,
                29
            ]
        },
        "BInfo": {
            "name": "50-氪金真冤种",
            "zhanli": 0,
            "hero": [
                29,
                11,
                3,
                4
            ]
        },
        "shengfuList": [
            1,
            2,
            4,
            2,
            1,
            2,
            4
        ]
    },
    {
        "id": 438,
        "no": 110206,
        "AInfo": {
            "name": "49-ZCY",
            "zhanli": 0,
            "hero": [
                33,
                7,
                4,
                17
            ]
        },
        "BInfo": {
            "name": "41-异界-淘金者",
            "zhanli": 0,
            "hero": [
                38,
                4,
                5,
                41
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 439,
        "no": 110207,
        "AInfo": {
            "name": "64-。。。。。。",
            "zhanli": 0,
            "hero": [
                38,
                22,
                40,
                29
            ]
        },
        "BInfo": {
            "name": "41-异界-淘金者",
            "zhanli": 0,
            "hero": [
                38,
                4,
                5,
                41
            ]
        },
        "shengfuList": [
            2,
            1,
            2,
            1,
            1,
            2,
            2,
            1,
            1
        ]
    },
    {
        "id": 440,
        "no": 110208,
        "AInfo": {
            "name": "50-氪金真冤种",
            "zhanli": 0,
            "hero": [
                29,
                11,
                3,
                4
            ]
        },
        "BInfo": {
            "name": "49-ZCY",
            "zhanli": 0,
            "hero": [
                33,
                7,
                4,
                17
            ]
        },
        "shengfuList": [
            4,
            4,
            4,
            4,
            3,
            3,
            3,
            3,
            4
        ]
    },
    {
        "id": 441,
        "no": 110301,
        "AInfo": {
            "name": "95-Atte",
            "zhanli": 0,
            "hero": [
                6,
                13,
                15,
                22
            ]
        },
        "BInfo": {
            "name": "91-李果",
            "zhanli": 0,
            "hero": [
                6,
                3,
                37,
                13
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 442,
        "no": 110302,
        "AInfo": {
            "name": "69-伴宫星自",
            "zhanli": 0,
            "hero": [
                5,
                4,
                7,
                41
            ]
        },
        "BInfo": {
            "name": "70-小陈",
            "zhanli": 0,
            "hero": [
                3,
                7,
                4,
                29
            ]
        },
        "shengfuList": [
            1,
            1,
            0,
            3,
            1
        ]
    },
    {
        "id": 443,
        "no": 110303,
        "AInfo": {
            "name": "83-行云流水",
            "zhanli": 0,
            "hero": [
                7,
                4,
                33,
                35
            ]
        },
        "BInfo": {
            "name": "75-Luo",
            "zhanli": 0,
            "hero": [
                22,
                13,
                6,
                30
            ]
        },
        "shengfuList": [
            1,
            1,
            1,
            1,
            2,
            1
        ]
    },
    {
        "id": 444,
        "no": 110304,
        "AInfo": {
            "name": "69-卓一塑业",
            "zhanli": 0,
            "hero": [
                5,
                4,
                41,
                18
            ]
        },
        "BInfo": {
            "name": "95-熠熠生辉",
            "zhanli": 0,
            "hero": [
                22,
                2,
                30,
                37
            ]
        },
        "shengfuList": [
            2,
            1,
            2,
            2,
            1,
            2,
            1,
            1,
            1
        ]
    },
    {
        "id": 445,
        "no": 110305,
        "AInfo": {
            "name": "91-李果",
            "zhanli": 0,
            "hero": [
                6,
                3,
                37,
                13
            ]
        },
        "BInfo": {
            "name": "69-伴宫星自",
            "zhanli": 0,
            "hero": [
                5,
                4,
                7,
                41
            ]
        },
        "shengfuList": [
            1,
            1,
            2,
            1,
            2,
            2,
            2,
            2
        ]
    },
    {
        "id": 446,
        "no": 110306,
        "AInfo": {
            "name": "83-行云流水",
            "zhanli": 0,
            "hero": [
                7,
                4,
                33,
                35
            ]
        },
        "BInfo": {
            "name": "69-卓一塑业",
            "zhanli": 0,
            "hero": [
                5,
                4,
                41,
                18
            ]
        },
        "shengfuList": [
            2,
            2,
            2,
            1,
            1,
            1,
            2,
            2
        ]
    },
    {
        "id": 447,
        "no": 110307,
        "AInfo": {
            "name": "91-李果",
            "zhanli": 0,
            "hero": [
                6,
                3,
                37,
                13
            ]
        },
        "BInfo": {
            "name": "83-行云流水",
            "zhanli": 0,
            "hero": [
                7,
                4,
                33,
                35
            ]
        },
        "shengfuList": [
            2,
            2,
            1,
            2,
            2,
            2
        ]
    },
    {
        "id": 448,
        "no": 110308,
        "AInfo": {
            "name": "69-伴宫星自",
            "zhanli": 0,
            "hero": [
                5,
                4,
                7,
                41
            ]
        },
        "BInfo": {
            "name": "69-卓一塑业",
            "zhanli": 0,
            "hero": [
                5,
                4,
                41,
                18
            ]
        },
        "shengfuList": [
            2,
            2,
            2,
            1,
            1,
            2,
            1,
            1,
            1
        ]
    },
    {
        "id": 449,
        "no": 110401,
        "AInfo": {
            "name": "101-tristy",
            "zhanli": 0,
            "hero": [
                3,
                34,
                36,
                40
            ]
        },
        "BInfo": {
            "name": "119-铁蛋",
            "zhanli": 0,
            "hero": [
                3,
                34,
                29,
                36
            ]
        },
        "shengfuList": [
            1,
            2,
            2,
            2,
            1,
            1,
            1,
            1
        ]
    },
    {
        "id": 450,
        "no": 110402,
        "AInfo": {
            "name": "117-不过须臾",
            "zhanli": 0,
            "hero": [
                3,
                25,
                20,
                36
            ]
        },
        "BInfo": {
            "name": "118-風尘依旧",
            "zhanli": 0,
            "hero": [
                27,
                11,
                17,
                16
            ]
        },
        "shengfuList": [
            3,
            2,
            1,
            1,
            3,
            1
        ]
    },
    {
        "id": 451,
        "no": 110403,
        "AInfo": {
            "name": "100-净添乱的汪汪",
            "zhanli": 0,
            "hero": [
                9,
                36,
                40,
                29
            ]
        },
        "BInfo": {
            "name": "110-Z.W",
            "zhanli": 0,
            "hero": [
                3,
                34,
                25,
                36
            ]
        },
        "shengfuList": [
            2,
            2,
            2,
            4,
            2
        ]
    },
    {
        "id": 452,
        "no": 110404,
        "AInfo": {
            "name": "99-河中山",
            "zhanli": 0,
            "hero": [
                34,
                3,
                32,
                27
            ]
        },
        "BInfo": {
            "name": "127-零六",
            "zhanli": 0,
            "hero": [
                9,
                36,
                29,
                34
            ]
        },
        "shengfuList": [
            1,
            2,
            1,
            1,
            1,
            1
        ]
    },
    {
        "id": 453,
        "no": 110405,
        "AInfo": {
            "name": "101-tristy",
            "zhanli": 0,
            "hero": [
                3,
                34,
                36,
                40
            ]
        },
        "BInfo": {
            "name": "117-不过须臾",
            "zhanli": 0,
            "hero": [
                3,
                25,
                20,
                36
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0,
            2
        ]
    },
    {
        "id": 454,
        "no": 110406,
        "AInfo": {
            "name": "110-Z.W",
            "zhanli": 0,
            "hero": [
                3,
                34,
                25,
                36
            ]
        },
        "BInfo": {
            "name": "99-河中山",
            "zhanli": 0,
            "hero": [
                34,
                3,
                32,
                27
            ]
        },
        "shengfuList": [
            2,
            2,
            2,
            2,
            2
        ]
    },
    {
        "id": 455,
        "no": 110407,
        "AInfo": {
            "name": "101-tristy",
            "zhanli": 0,
            "hero": [
                3,
                34,
                36,
                40
            ]
        },
        "BInfo": {
            "name": "110-Z.W",
            "zhanli": 0,
            "hero": [
                3,
                34,
                25,
                36
            ]
        },
        "shengfuList": [
            1,
            1,
            2,
            2,
            1,
            2,
            1,
            2,
            2
        ]
    },
    {
        "id": 456,
        "no": 110408,
        "AInfo": {
            "name": "117-不过须臾",
            "zhanli": 0,
            "hero": [
                3,
                25,
                20,
                36
            ]
        },
        "BInfo": {
            "name": "99-河中山",
            "zhanli": 0,
            "hero": [
                34,
                3,
                32,
                27
            ]
        },
        "shengfuList": [
            1,
            2,
            1,
            2,
            2,
            1,
            1,
            2,
            1
        ]
    },
    {
        "id": 457,
        "no": 110501,
        "AInfo": {
            "name": "129-旧城之下",
            "zhanli": 0,
            "hero": [
                9,
                25,
                36,
                13
            ]
        },
        "BInfo": {
            "name": "159-Jason",
            "zhanli": 0,
            "hero": [
                5,
                4,
                41,
                1
            ]
        },
        "shengfuList": [
            1,
            2,
            1,
            1,
            2,
            1,
            1
        ]
    },
    {
        "id": 458,
        "no": 110502,
        "AInfo": {
            "name": "145-杜佳捷",
            "zhanli": 0,
            "hero": [
                38,
                2,
                29,
                36
            ]
        },
        "BInfo": {
            "name": "144-zwy",
            "zhanli": 0,
            "hero": [
                4,
                38,
                35,
                11
            ]
        },
        "shengfuList": [
            4,
            1,
            2,
            4,
            4,
            1,
            2
        ]
    },
    {
        "id": 459,
        "no": 110503,
        "AInfo": {
            "name": "149-灰企鹅呆瓜",
            "zhanli": 0,
            "hero": [
                5,
                38,
                41,
                11
            ]
        },
        "BInfo": {
            "name": "151-suola",
            "zhanli": 0,
            "hero": [
                34,
                3,
                17,
                16
            ]
        },
        "shengfuList": [
            1,
            1,
            3,
            2,
            1,
            1
        ]
    },
    {
        "id": 460,
        "no": 110504,
        "AInfo": {
            "name": "133-神经蛙",
            "zhanli": 0,
            "hero": [
                29,
                38,
                4,
                11
            ]
        },
        "BInfo": {
            "name": "131-孔琦",
            "zhanli": 0,
            "hero": [
                30,
                22,
                39,
                2
            ]
        },
        "shengfuList": [
            1,
            1,
            1,
            4,
            1,
            2,
            2,
            4,
            1
        ]
    },
    {
        "id": 461,
        "no": 110505,
        "AInfo": {
            "name": "129-旧城之下",
            "zhanli": 0,
            "hero": [
                9,
                25,
                36,
                13
            ]
        },
        "BInfo": {
            "name": "144-zwy",
            "zhanli": 0,
            "hero": [
                4,
                38,
                35,
                11
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 462,
        "no": 110506,
        "AInfo": {
            "name": "149-灰企鹅呆瓜",
            "zhanli": 0,
            "hero": [
                5,
                38,
                41,
                11
            ]
        },
        "BInfo": {
            "name": "133-神经蛙",
            "zhanli": 0,
            "hero": [
                29,
                38,
                4,
                11
            ]
        },
        "shengfuList": [
            3,
            3,
            2,
            3,
            3,
            3
        ]
    },
    {
        "id": 463,
        "no": 110507,
        "AInfo": {
            "name": "144-zwy",
            "zhanli": 0,
            "hero": [
                4,
                38,
                35,
                11
            ]
        },
        "BInfo": {
            "name": "133-神经蛙",
            "zhanli": 0,
            "hero": [
                29,
                38,
                4,
                11
            ]
        },
        "shengfuList": [
            3,
            3,
            3,
            3,
            3
        ]
    },
    {
        "id": 464,
        "no": 110508,
        "AInfo": {
            "name": "129-旧城之下",
            "zhanli": 0,
            "hero": [
                9,
                25,
                36,
                13
            ]
        },
        "BInfo": {
            "name": "149-灰企鹅呆瓜",
            "zhanli": 0,
            "hero": [
                5,
                38,
                41,
                11
            ]
        },
        "shengfuList": [
            2,
            2,
            1,
            3,
            2,
            1,
            1,
            3
        ]
    },
    {
        "id": 465,
        "no": 110601,
        "AInfo": {
            "name": "166-顾圆（水貂兔",
            "zhanli": 0,
            "hero": [
                13,
                6,
                39,
                22
            ]
        },
        "BInfo": {
            "name": "167-qq",
            "zhanli": 0,
            "hero": [
                11,
                4,
                17,
                38
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 466,
        "no": 110602,
        "AInfo": {
            "name": "177-烟头烫外星人",
            "zhanli": 0,
            "hero": [
                11,
                5,
                41,
                28
            ]
        },
        "BInfo": {
            "name": "176-柳暗花明",
            "zhanli": 0,
            "hero": [
                9,
                34,
                40,
                36
            ]
        },
        "shengfuList": [
            1,
            3,
            3,
            3,
            2,
            3
        ]
    },
    {
        "id": 467,
        "no": 110603,
        "AInfo": {
            "name": "161-青辰",
            "zhanli": 0,
            "hero": [
                2,
                22,
                30,
                6
            ]
        },
        "BInfo": {
            "name": "170-阿源",
            "zhanli": 0,
            "hero": [
                4,
                35,
                7,
                3
            ]
        },
        "shengfuList": [
            2,
            4,
            4,
            1,
            2,
            4
        ]
    },
    {
        "id": 468,
        "no": 110604,
        "AInfo": {
            "name": "166-阿白",
            "zhanli": 0,
            "hero": [
                36,
                9,
                10,
                2
            ]
        },
        "BInfo": {
            "name": "190-神秘人物",
            "zhanli": 0,
            "hero": [
                6,
                13,
                37,
                22
            ]
        },
        "shengfuList": [
            2,
            1,
            1,
            2,
            2,
            2,
            0,
            0,
            0
        ]
    },
    {
        "id": 469,
        "no": 110605,
        "AInfo": {
            "name": "166-顾圆（水貂兔",
            "zhanli": 0,
            "hero": [
                13,
                6,
                39,
                22
            ]
        },
        "BInfo": {
            "name": "177-烟头烫外星人",
            "zhanli": 0,
            "hero": [
                11,
                5,
                41,
                28
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 470,
        "no": 110606,
        "AInfo": {
            "name": "170-阿源",
            "zhanli": 0,
            "hero": [
                4,
                35,
                7,
                3
            ]
        },
        "BInfo": {
            "name": "166-阿白",
            "zhanli": 0,
            "hero": [
                36,
                9,
                10,
                2
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 471,
        "no": 110607,
        "AInfo": {
            "name": "166-顾圆（水貂兔",
            "zhanli": 0,
            "hero": [
                13,
                6,
                39,
                22
            ]
        },
        "BInfo": {
            "name": "166-阿白",
            "zhanli": 0,
            "hero": [
                36,
                9,
                10,
                2
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 472,
        "no": 110608,
        "AInfo": {
            "name": "177-烟头烫外星人",
            "zhanli": 0,
            "hero": [
                11,
                5,
                41,
                28
            ]
        },
        "BInfo": {
            "name": "170-阿源",
            "zhanli": 0,
            "hero": [
                4,
                35,
                7,
                3
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 473,
        "no": 110701,
        "AInfo": {
            "name": "200-镇魂CSI",
            "zhanli": 0,
            "hero": [
                3,
                7,
                4,
                29
            ]
        },
        "BInfo": {
            "name": "204-袁骏",
            "zhanli": 0,
            "hero": [
                30,
                22,
                2,
                37
            ]
        },
        "shengfuList": [
            1,
            2,
            4,
            1,
            1,
            1,
            4,
            1
        ]
    },
    {
        "id": 474,
        "no": 110702,
        "AInfo": {
            "name": "193-泡泡跑得快",
            "zhanli": 0,
            "hero": [
                11,
                16,
                17,
                3
            ]
        },
        "BInfo": {
            "name": "208-杀破猪",
            "zhanli": 0,
            "hero": [
                30,
                2,
                22,
                37
            ]
        },
        "shengfuList": [
            1,
            1,
            2,
            4,
            2,
            1,
            2,
            4
        ]
    },
    {
        "id": 475,
        "no": 110703,
        "AInfo": {
            "name": "194-Dang",
            "zhanli": 0,
            "hero": [
                6,
                13,
                22,
                30
            ]
        },
        "BInfo": {
            "name": "206-电量不足",
            "zhanli": 0,
            "hero": [
                3,
                11,
                5,
                25
            ]
        },
        "shengfuList": [
            2,
            2,
            2,
            4,
            2
        ]
    },
    {
        "id": 476,
        "no": 110704,
        "AInfo": {
            "name": "200-黑曜",
            "zhanli": 0,
            "hero": [
                2,
                22,
                37,
                6
            ]
        },
        "BInfo": {
            "name": "201-断罪之燚",
            "zhanli": 0,
            "hero": [
                22,
                2,
                30,
                39
            ]
        },
        "shengfuList": [
            1,
            1,
            3,
            3,
            2,
            1
        ]
    },
    {
        "id": 477,
        "no": 110705,
        "AInfo": {
            "name": "200-镇魂CSI",
            "zhanli": 0,
            "hero": [
                3,
                7,
                4,
                29
            ]
        },
        "BInfo": {
            "name": "208-杀破猪",
            "zhanli": 0,
            "hero": [
                30,
                2,
                22,
                37
            ]
        },
        "shengfuList": [
            1,
            2,
            4,
            1,
            1,
            2,
            4,
            2
        ]
    },
    {
        "id": 478,
        "no": 110706,
        "AInfo": {
            "name": "206-电量不足",
            "zhanli": 0,
            "hero": [
                3,
                11,
                5,
                25
            ]
        },
        "BInfo": {
            "name": "200-黑曜",
            "zhanli": 0,
            "hero": [
                2,
                22,
                37,
                6
            ]
        },
        "shengfuList": [
            1,
            1,
            1,
            3,
            1
        ]
    },
    {
        "id": 479,
        "no": 110707,
        "AInfo": {
            "name": "200-镇魂CSI",
            "zhanli": 0,
            "hero": [
                3,
                7,
                4,
                29
            ]
        },
        "BInfo": {
            "name": "200-黑曜",
            "zhanli": 0,
            "hero": [
                2,
                22,
                37,
                6
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 480,
        "no": 110708,
        "AInfo": {
            "name": "208-杀破猪",
            "zhanli": 0,
            "hero": [
                30,
                2,
                22,
                37
            ]
        },
        "BInfo": {
            "name": "206-电量不足",
            "zhanli": 0,
            "hero": [
                3,
                11,
                5,
                25
            ]
        },
        "shengfuList": [
            2,
            1,
            2,
            2,
            2,
            2
        ]
    },
    {
        "id": 481,
        "no": 110801,
        "AInfo": {
            "name": "230-乱舞夜樱",
            "zhanli": 0,
            "hero": [
                5,
                3,
                11,
                25
            ]
        },
        "BInfo": {
            "name": "255-X.A.Y",
            "zhanli": 0,
            "hero": [
                22,
                3,
                2,
                37
            ]
        },
        "shengfuList": [
            3,
            3,
            3,
            3,
            3
        ]
    },
    {
        "id": 482,
        "no": 110802,
        "AInfo": {
            "name": "242-Prul",
            "zhanli": 0,
            "hero": [
                4,
                35,
                33,
                7
            ]
        },
        "BInfo": {
            "name": "238-夜风",
            "zhanli": 0,
            "hero": [
                37,
                32,
                22,
                3
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 483,
        "no": 110803,
        "AInfo": {
            "name": "246-旋风大狗子",
            "zhanli": 0,
            "hero": [
                6,
                13,
                15,
                1
            ]
        },
        "BInfo": {
            "name": "234-湖北中和信合",
            "zhanli": 0,
            "hero": [
                3,
                4,
                7,
                29
            ]
        },
        "shengfuList": [
            4,
            4,
            4,
            4,
            4
        ]
    },
    {
        "id": 484,
        "no": 110804,
        "AInfo": {
            "name": "232-三火",
            "zhanli": 0,
            "hero": [
                2,
                30,
                22,
                37
            ]
        },
        "BInfo": {
            "name": "253-余月",
            "zhanli": 0,
            "hero": [
                5,
                41,
                13,
                1
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 485,
        "no": 110805,
        "AInfo": {
            "name": "230-乱舞夜樱",
            "zhanli": 0,
            "hero": [
                5,
                3,
                11,
                25
            ]
        },
        "BInfo": {
            "name": "238-夜风",
            "zhanli": 0,
            "hero": [
                37,
                32,
                22,
                3
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 486,
        "no": 110806,
        "AInfo": {
            "name": "234-湖北中和信合",
            "zhanli": 0,
            "hero": [
                3,
                4,
                7,
                29
            ]
        },
        "BInfo": {
            "name": "232-三火",
            "zhanli": 0,
            "hero": [
                2,
                30,
                22,
                37
            ]
        },
        "shengfuList": [
            0,
            3,
            3,
            3,
            3
        ]
    },
    {
        "id": 487,
        "no": 110807,
        "AInfo": {
            "name": "238-夜风",
            "zhanli": 0,
            "hero": [
                37,
                32,
                22,
                3
            ]
        },
        "BInfo": {
            "name": "232-三火",
            "zhanli": 0,
            "hero": [
                2,
                30,
                22,
                37
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 488,
        "no": 110808,
        "AInfo": {
            "name": "230-乱舞夜樱",
            "zhanli": 0,
            "hero": [
                5,
                3,
                11,
                25
            ]
        },
        "BInfo": {
            "name": "234-湖北中和信合",
            "zhanli": 0,
            "hero": [
                3,
                4,
                7,
                29
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 489,
        "no": 110901,
        "AInfo": {
            "name": "263-Re.",
            "zhanli": 0,
            "hero": [
                2,
                22,
                6,
                37
            ]
        },
        "BInfo": {
            "name": "265-阿源",
            "zhanli": 0,
            "hero": [
                3,
                32,
                6,
                37
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 490,
        "no": 110902,
        "AInfo": {
            "name": "277-橘子来了",
            "zhanli": 0,
            "hero": [
                8,
                2,
                10,
                42
            ]
        },
        "BInfo": {
            "name": "265-勤",
            "zhanli": 0,
            "hero": [
                22,
                37,
                2,
                30
            ]
        },
        "shengfuList": [
            1,
            1,
            1,
            3,
            2,
            2,
            1
        ]
    },
    {
        "id": 491,
        "no": 110903,
        "AInfo": {
            "name": "264-石头",
            "zhanli": 0,
            "hero": [
                22,
                2,
                37,
                30
            ]
        },
        "BInfo": {
            "name": "265-凤凰涅槃",
            "zhanli": 0,
            "hero": [
                7,
                21,
                19,
                1
            ]
        },
        "shengfuList": [
            2,
            4,
            4,
            4,
            1,
            4
        ]
    },
    {
        "id": 492,
        "no": 110904,
        "AInfo": {
            "name": "262-陈炜鹏",
            "zhanli": 0,
            "hero": [
                3,
                34,
                36,
                29
            ]
        },
        "BInfo": {
            "name": "281-太阳出来去爬",
            "zhanli": 0,
            "hero": [
                5,
                41,
                3,
                1
            ]
        },
        "shengfuList": [
            1,
            2,
            2,
            2,
            1,
            2,
            2
        ]
    },
    {
        "id": 493,
        "no": 110905,
        "AInfo": {
            "name": "265-阿源",
            "zhanli": 0,
            "hero": [
                3,
                32,
                6,
                37
            ]
        },
        "BInfo": {
            "name": "277-橘子来了",
            "zhanli": 0,
            "hero": [
                8,
                2,
                10,
                42
            ]
        },
        "shengfuList": [
            3,
            3,
            3,
            3,
            3
        ]
    },
    {
        "id": 494,
        "no": 110906,
        "AInfo": {
            "name": "265-凤凰涅槃",
            "zhanli": 0,
            "hero": [
                7,
                21,
                19,
                1
            ]
        },
        "BInfo": {
            "name": "281-太阳出来去爬",
            "zhanli": 0,
            "hero": [
                5,
                41,
                3,
                1
            ]
        },
        "shengfuList": [
            0,
            2,
            1,
            1,
            4,
            2,
            2
        ]
    },
    {
        "id": 495,
        "no": 110907,
        "AInfo": {
            "name": "277-橘子来了",
            "zhanli": 0,
            "hero": [
                8,
                2,
                10,
                42
            ]
        },
        "BInfo": {
            "name": "265-凤凰涅槃",
            "zhanli": 0,
            "hero": [
                7,
                21,
                19,
                1
            ]
        },
        "shengfuList": [
            0,
            4,
            4,
            4,
            4,
            4
        ]
    },
    {
        "id": 496,
        "no": 110908,
        "AInfo": {
            "name": "265-阿源",
            "zhanli": 0,
            "hero": [
                3,
                32,
                6,
                37
            ]
        },
        "BInfo": {
            "name": "281-太阳出来去爬",
            "zhanli": 0,
            "hero": [
                5,
                41,
                3,
                1
            ]
        },
        "shengfuList": [
            2,
            2,
            2,
            2,
            2
        ]
    },
    {
        "id": 497,
        "no": 111001,
        "AInfo": {
            "name": "292-舒适圈",
            "zhanli": 0,
            "hero": [
                4,
                33,
                7,
                35
            ]
        },
        "BInfo": {
            "name": "298-Contin",
            "zhanli": 0,
            "hero": [
                29,
                38,
                4,
                40
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 498,
        "no": 111002,
        "AInfo": {
            "name": "320-马甲",
            "zhanli": 0,
            "hero": [
                37,
                2,
                22,
                30
            ]
        },
        "BInfo": {
            "name": "318-异界淘金者",
            "zhanli": 0,
            "hero": [
                22,
                2,
                37,
                30
            ]
        },
        "shengfuList": [
            1,
            1,
            3,
            3,
            2,
            1
        ]
    },
    {
        "id": 499,
        "no": 111003,
        "AInfo": {
            "name": "319-十九",
            "zhanli": 0,
            "hero": [
                41,
                11,
                5,
                4
            ]
        },
        "BInfo": {
            "name": "318-咒法巨犟格罗",
            "zhanli": 0,
            "hero": [
                4,
                7,
                35,
                38
            ]
        },
        "shengfuList": [
            1,
            4,
            3,
            3,
            2,
            4,
            3,
            3
        ]
    },
    {
        "id": 500,
        "no": 111004,
        "AInfo": {
            "name": "296-听故事的人",
            "zhanli": 0,
            "hero": [
                22,
                3,
                37,
                2
            ]
        },
        "BInfo": {
            "name": "318-糯米糍滋",
            "zhanli": 0,
            "hero": [
                6,
                5,
                13,
                4
            ]
        },
        "shengfuList": [
            4,
            1,
            1,
            1,
            4,
            1,
            2,
            2
        ]
    },
    {
        "id": 501,
        "no": 111005,
        "AInfo": {
            "name": "292-舒适圈",
            "zhanli": 0,
            "hero": [
                4,
                33,
                7,
                35
            ]
        },
        "BInfo": {
            "name": "320-马甲",
            "zhanli": 0,
            "hero": [
                37,
                2,
                22,
                30
            ]
        },
        "shengfuList": [
            1,
            2,
            1,
            3,
            1,
            1
        ]
    },
    {
        "id": 502,
        "no": 111006,
        "AInfo": {
            "name": "319-十九",
            "zhanli": 0,
            "hero": [
                41,
                11,
                5,
                4
            ]
        },
        "BInfo": {
            "name": "318-糯米糍滋",
            "zhanli": 0,
            "hero": [
                6,
                5,
                13,
                4
            ]
        },
        "shengfuList": [
            4,
            4,
            2,
            4,
            4
        ]
    },
    {
        "id": 503,
        "no": 111007,
        "AInfo": {
            "name": "320-马甲",
            "zhanli": 0,
            "hero": [
                37,
                2,
                22,
                30
            ]
        },
        "BInfo": {
            "name": "319-十九",
            "zhanli": 0,
            "hero": [
                41,
                11,
                5,
                4
            ]
        },
        "shengfuList": [
            0,
            2,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 504,
        "no": 111008,
        "AInfo": {
            "name": "292-舒适圈",
            "zhanli": 0,
            "hero": [
                4,
                33,
                7,
                35
            ]
        },
        "BInfo": {
            "name": "318-糯米糍滋",
            "zhanli": 0,
            "hero": [
                6,
                5,
                13,
                4
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 505,
        "no": 111101,
        "AInfo": {
            "name": "336-药膳粥",
            "zhanli": 0,
            "hero": [
                3,
                5,
                41,
                11
            ]
        },
        "BInfo": {
            "name": "340-三四",
            "zhanli": 0,
            "hero": [
                1,
                41,
                13,
                5
            ]
        },
        "shengfuList": [
            3,
            3,
            3,
            3,
            3
        ]
    },
    {
        "id": 506,
        "no": 111102,
        "AInfo": {
            "name": "337-入眼1",
            "zhanli": 0,
            "hero": [
                5,
                4,
                11,
                41
            ]
        },
        "BInfo": {
            "name": "333-Tong",
            "zhanli": 0,
            "hero": [
                22,
                2,
                30,
                39
            ]
        },
        "shengfuList": [
            3,
            2,
            3,
            3,
            3,
            2,
            3
        ]
    },
    {
        "id": 507,
        "no": 111103,
        "AInfo": {
            "name": "337-入眼2",
            "zhanli": 0,
            "hero": [
                41,
                38,
                29,
                4
            ]
        },
        "BInfo": {
            "name": "330-小凯",
            "zhanli": 0,
            "hero": [
                3,
                34,
                29,
                40
            ]
        },
        "shengfuList": [
            4,
            1,
            1,
            3,
            4,
            1,
            1
        ]
    },
    {
        "id": 508,
        "no": 111104,
        "AInfo": {
            "name": "333-摸鱼",
            "zhanli": 0,
            "hero": [
                13,
                6,
                22,
                39
            ]
        },
        "BInfo": {
            "name": "335-代理记账Ma",
            "zhanli": 0,
            "hero": [
                9,
                34,
                29,
                40
            ]
        },
        "shengfuList": [
            1,
            1,
            1,
            4,
            1,
            2,
            1
        ]
    },
    {
        "id": 509,
        "no": 111105,
        "AInfo": {
            "name": "336-药膳粥",
            "zhanli": 0,
            "hero": [
                3,
                5,
                41,
                11
            ]
        },
        "BInfo": {
            "name": "337-入眼1",
            "zhanli": 0,
            "hero": [
                5,
                4,
                11,
                41
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 510,
        "no": 111106,
        "AInfo": {
            "name": "337-入眼2",
            "zhanli": 0,
            "hero": [
                41,
                38,
                29,
                4
            ]
        },
        "BInfo": {
            "name": "333-摸鱼",
            "zhanli": 0,
            "hero": [
                13,
                6,
                22,
                39
            ]
        },
        "shengfuList": [
            1,
            1,
            3,
            3,
            2,
            2,
            3
        ]
    },
    {
        "id": 511,
        "no": 111107,
        "AInfo": {
            "name": "336-药膳粥",
            "zhanli": 0,
            "hero": [
                3,
                5,
                41,
                11
            ]
        },
        "BInfo": {
            "name": "333-摸鱼",
            "zhanli": 0,
            "hero": [
                13,
                6,
                22,
                39
            ]
        },
        "shengfuList": [
            3,
            3,
            3,
            3,
            3
        ]
    },
    {
        "id": 512,
        "no": 111108,
        "AInfo": {
            "name": "337-入眼1",
            "zhanli": 0,
            "hero": [
                5,
                4,
                11,
                41
            ]
        },
        "BInfo": {
            "name": "337-入眼2",
            "zhanli": 0,
            "hero": [
                41,
                38,
                29,
                4
            ]
        },
        "shengfuList": [
            3,
            2,
            2,
            2,
            3,
            1,
            1,
            2,
            3
        ]
    },
    {
        "id": 513,
        "no": 111201,
        "AInfo": {
            "name": "354-无语到没话说",
            "zhanli": 0,
            "hero": [
                41,
                5,
                4,
                11
            ]
        },
        "BInfo": {
            "name": "361-LSJ",
            "zhanli": 0,
            "hero": [
                2,
                22,
                9,
                10
            ]
        },
        "shengfuList": [
            1,
            3,
            3,
            3,
            2,
            3
        ]
    },
    {
        "id": 514,
        "no": 111202,
        "AInfo": {
            "name": "353-善霭",
            "zhanli": 0,
            "hero": [
                11,
                3,
                17,
                4
            ]
        },
        "BInfo": {
            "name": "361-Sam.Zh",
            "zhanli": 0,
            "hero": [
                22,
                30,
                2,
                37
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 515,
        "no": 111203,
        "AInfo": {
            "name": "354-洎信",
            "zhanli": 0,
            "hero": [
                6,
                32,
                37,
                22
            ]
        },
        "BInfo": {
            "name": "363-带给人们幸福",
            "zhanli": 0,
            "hero": [
                4,
                22,
                41,
                2
            ]
        },
        "shengfuList": [
            1,
            3,
            2,
            3,
            2,
            3,
            2,
            3
        ]
    },
    {
        "id": 516,
        "no": 111204,
        "AInfo": {
            "name": "354-Sky",
            "zhanli": 0,
            "hero": [
                5,
                41,
                11,
                1
            ]
        },
        "BInfo": {
            "name": "354-柴腾凯",
            "zhanli": 0,
            "hero": [
                5,
                1,
                41,
                11
            ]
        },
        "shengfuList": [
            1,
            3,
            2,
            1,
            1,
            3
        ]
    },
    {
        "id": 517,
        "no": 111205,
        "AInfo": {
            "name": "354-无语到没话说",
            "zhanli": 0,
            "hero": [
                41,
                5,
                4,
                11
            ]
        },
        "BInfo": {
            "name": "353-善霭",
            "zhanli": 0,
            "hero": [
                11,
                3,
                17,
                4
            ]
        },
        "shengfuList": [
            1,
            1,
            2,
            1,
            2,
            1,
            1
        ]
    },
    {
        "id": 518,
        "no": 111206,
        "AInfo": {
            "name": "354-洎信",
            "zhanli": 0,
            "hero": [
                6,
                32,
                37,
                22
            ]
        },
        "BInfo": {
            "name": "354-Sky",
            "zhanli": 0,
            "hero": [
                5,
                41,
                11,
                1
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 519,
        "no": 111207,
        "AInfo": {
            "name": "353-善霭",
            "zhanli": 0,
            "hero": [
                11,
                3,
                17,
                4
            ]
        },
        "BInfo": {
            "name": "354-洎信",
            "zhanli": 0,
            "hero": [
                6,
                32,
                37,
                22
            ]
        },
        "shengfuList": [
            1,
            1,
            1,
            2,
            1,
            1
        ]
    },
    {
        "id": 520,
        "no": 111208,
        "AInfo": {
            "name": "354-无语到没话说",
            "zhanli": 0,
            "hero": [
                41,
                5,
                4,
                11
            ]
        },
        "BInfo": {
            "name": "354-Sky",
            "zhanli": 0,
            "hero": [
                5,
                41,
                11,
                1
            ]
        },
        "shengfuList": [
            2,
            2,
            1,
            2,
            2,
            2
        ]
    },
    {
        "id": 521,
        "no": 111301,
        "AInfo": {
            "name": "385-微笑",
            "zhanli": 0,
            "hero": [
                5,
                41,
                38,
                11
            ]
        },
        "BInfo": {
            "name": "385-WO笑笑",
            "zhanli": 0,
            "hero": [
                7,
                5,
                4,
                41
            ]
        },
        "shengfuList": [
            3,
            4,
            2,
            4,
            3,
            4,
            2
        ]
    },
    {
        "id": 522,
        "no": 111302,
        "AInfo": {
            "name": "398-一只奶黄包",
            "zhanli": 0,
            "hero": [
                37,
                32,
                3,
                29
            ]
        },
        "BInfo": {
            "name": "397-独眼king",
            "zhanli": 0,
            "hero": [
                28,
                39,
                4,
                11
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 523,
        "no": 111303,
        "AInfo": {
            "name": "413-淮南冯诗诗",
            "zhanli": 0,
            "hero": [
                11,
                5,
                41,
                4
            ]
        },
        "BInfo": {
            "name": "393-一轮明月",
            "zhanli": 0,
            "hero": [
                34,
                4,
                29,
                3
            ]
        },
        "shengfuList": [
            4,
            2,
            1,
            4,
            4,
            2
        ]
    },
    {
        "id": 524,
        "no": 111304,
        "AInfo": {
            "name": "393-漫漫长路人会迷路",
            "zhanli": 0,
            "hero": [
                33,
                42,
                10,
                9
            ]
        },
        "BInfo": {
            "name": "395-豹米花",
            "zhanli": 0,
            "hero": [
                5,
                11,
                41,
                4
            ]
        },
        "shengfuList": [
            2,
            2,
            4,
            0,
            1,
            2,
            4
        ]
    },
    {
        "id": 525,
        "no": 111305,
        "AInfo": {
            "name": "385-WO笑笑",
            "zhanli": 0,
            "hero": [
                7,
                5,
                4,
                41
            ]
        },
        "BInfo": {
            "name": "398-一只奶黄包",
            "zhanli": 0,
            "hero": [
                37,
                32,
                3,
                29
            ]
        },
        "shengfuList": [
            1,
            1,
            1,
            1,
            2,
            1
        ]
    },
    {
        "id": 526,
        "no": 111306,
        "AInfo": {
            "name": "393-一轮明月",
            "zhanli": 0,
            "hero": [
                34,
                4,
                29,
                3
            ]
        },
        "BInfo": {
            "name": "395-豹米花",
            "zhanli": 0,
            "hero": [
                5,
                11,
                41,
                4
            ]
        },
        "shengfuList": [
            2,
            1,
            1,
            1,
            2,
            1,
            1
        ]
    },
    {
        "id": 527,
        "no": 111307,
        "AInfo": {
            "name": "398-一只奶黄包",
            "zhanli": 0,
            "hero": [
                37,
                32,
                3,
                29
            ]
        },
        "BInfo": {
            "name": "395-豹米花",
            "zhanli": 0,
            "hero": [
                5,
                11,
                41,
                4
            ]
        },
        "shengfuList": [
            1,
            1,
            1,
            2,
            1,
            1
        ]
    },
    {
        "id": 528,
        "no": 111308,
        "AInfo": {
            "name": "385-WO笑笑",
            "zhanli": 0,
            "hero": [
                7,
                5,
                4,
                41
            ]
        },
        "BInfo": {
            "name": "393-一轮明月",
            "zhanli": 0,
            "hero": [
                34,
                4,
                29,
                3
            ]
        },
        "shengfuList": [
            2,
            2,
            1,
            4,
            1,
            1,
            2,
            4
        ]
    },
    {
        "id": 529,
        "no": 111401,
        "AInfo": {
            "name": "418-想要猫爬架",
            "zhanli": 0,
            "hero": [
                5,
                41,
                1,
                4
            ]
        },
        "BInfo": {
            "name": "441-邱阳",
            "zhanli": 0,
            "hero": [
                5,
                41,
                4,
                11
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 530,
        "no": 111402,
        "AInfo": {
            "name": "417-岁寒",
            "zhanli": 0,
            "hero": [
                5,
                13,
                41,
                1
            ]
        },
        "BInfo": {
            "name": "441-虾仁",
            "zhanli": 0,
            "hero": [
                39,
                2,
                22,
                30
            ]
        },
        "shengfuList": [
            3,
            4,
            2,
            1,
            3,
            4,
            1,
            1
        ]
    },
    {
        "id": 531,
        "no": 111403,
        "AInfo": {
            "name": "417-建峰",
            "zhanli": 0,
            "hero": [
                3,
                34,
                25,
                36
            ]
        },
        "BInfo": {
            "name": "436-Malone",
            "zhanli": 0,
            "hero": [
                5,
                15,
                6,
                1
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 532,
        "no": 111404,
        "AInfo": {
            "name": "418-恶势力",
            "zhanli": 0,
            "hero": [
                4,
                7,
                3,
                29
            ]
        },
        "BInfo": {
            "name": "441-岁岁平安",
            "zhanli": 0,
            "hero": [
                22,
                42,
                2,
                9
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 533,
        "no": 111405,
        "AInfo": {
            "name": "418-想要猫爬架",
            "zhanli": 0,
            "hero": [
                5,
                41,
                1,
                4
            ]
        },
        "BInfo": {
            "name": "417-岁寒",
            "zhanli": 0,
            "hero": [
                5,
                13,
                41,
                1
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 534,
        "no": 111406,
        "AInfo": {
            "name": "417-建峰",
            "zhanli": 0,
            "hero": [
                3,
                34,
                25,
                36
            ]
        },
        "BInfo": {
            "name": "418-恶势力",
            "zhanli": 0,
            "hero": [
                4,
                7,
                3,
                29
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 535,
        "no": 111407,
        "AInfo": {
            "name": "417-岁寒",
            "zhanli": 0,
            "hero": [
                5,
                13,
                41,
                1
            ]
        },
        "BInfo": {
            "name": "418-恶势力",
            "zhanli": 0,
            "hero": [
                4,
                7,
                3,
                29
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 536,
        "no": 111408,
        "AInfo": {
            "name": "418-想要猫爬架",
            "zhanli": 0,
            "hero": [
                5,
                41,
                1,
                4
            ]
        },
        "BInfo": {
            "name": "417-建峰",
            "zhanli": 0,
            "hero": [
                3,
                34,
                25,
                36
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 537,
        "no": 111501,
        "AInfo": {
            "name": "453-生",
            "zhanli": 0,
            "hero": [
                41,
                29,
                4,
                38
            ]
        },
        "BInfo": {
            "name": "475-随便",
            "zhanli": 0,
            "hero": [
                35,
                4,
                7,
                33
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 538,
        "no": 111502,
        "AInfo": {
            "name": "468-9527",
            "zhanli": 0,
            "hero": [
                4,
                5,
                41,
                38
            ]
        },
        "BInfo": {
            "name": "478-青山",
            "zhanli": 0,
            "hero": [
                30,
                40,
                22,
                37
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 539,
        "no": 111503,
        "AInfo": {
            "name": "467-寂风",
            "zhanli": 0,
            "hero": [
                5,
                41,
                38,
                4
            ]
        },
        "BInfo": {
            "name": "458-换个发牌员吧",
            "zhanli": 0,
            "hero": [
                32,
                11,
                17,
                3
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 540,
        "no": 111504,
        "AInfo": {
            "name": "449-974577",
            "zhanli": 0,
            "hero": [
                9,
                36,
                29,
                34
            ]
        },
        "BInfo": {
            "name": "473-雨落轻",
            "zhanli": 0,
            "hero": [
                9,
                34,
                36,
                29
            ]
        },
        "shengfuList": [
            3,
            3,
            3,
            4,
            3,
            3
        ]
    },
    {
        "id": 541,
        "no": 111505,
        "AInfo": {
            "name": "453-生",
            "zhanli": 0,
            "hero": [
                41,
                29,
                4,
                38
            ]
        },
        "BInfo": {
            "name": "468-9527",
            "zhanli": 0,
            "hero": [
                4,
                5,
                41,
                38
            ]
        },
        "shengfuList": [
            4,
            2,
            4,
            1,
            4,
            1,
            4
        ]
    },
    {
        "id": 542,
        "no": 111506,
        "AInfo": {
            "name": "467-寂风",
            "zhanli": 0,
            "hero": [
                5,
                41,
                38,
                4
            ]
        },
        "BInfo": {
            "name": "449-974577",
            "zhanli": 0,
            "hero": [
                9,
                36,
                29,
                34
            ]
        },
        "shengfuList": [
            2,
            2,
            2,
            1,
            2,
            2
        ]
    },
    {
        "id": 543,
        "no": 111507,
        "AInfo": {
            "name": "453-生",
            "zhanli": 0,
            "hero": [
                41,
                29,
                4,
                38
            ]
        },
        "BInfo": {
            "name": "467-寂风",
            "zhanli": 0,
            "hero": [
                5,
                41,
                38,
                4
            ]
        },
        "shengfuList": [
            4,
            1,
            2,
            1,
            4,
            1,
            1,
            1
        ]
    },
    {
        "id": 544,
        "no": 111508,
        "AInfo": {
            "name": "468-9527",
            "zhanli": 0,
            "hero": [
                4,
                5,
                41,
                38
            ]
        },
        "BInfo": {
            "name": "449-974577",
            "zhanli": 0,
            "hero": [
                9,
                36,
                29,
                34
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 545,
        "no": 111601,
        "AInfo": {
            "name": "481-张三",
            "zhanli": 0,
            "hero": [
                6,
                22,
                13,
                39
            ]
        },
        "BInfo": {
            "name": "489-o。O",
            "zhanli": 0,
            "hero": [
                22,
                30,
                2,
                37
            ]
        },
        "shengfuList": [
            3,
            3,
            3,
            3,
            3
        ]
    },
    {
        "id": 546,
        "no": 111602,
        "AInfo": {
            "name": "481-月下独酌",
            "zhanli": 0,
            "hero": [
                18,
                26,
                37,
                30
            ]
        },
        "BInfo": {
            "name": "481-星辰",
            "zhanli": 0,
            "hero": [
                11,
                3,
                4,
                29
            ]
        },
        "shengfuList": [
            1,
            1,
            4,
            1,
            1,
            2,
            4,
            2,
            2
        ]
    },
    {
        "id": 547,
        "no": 111603,
        "AInfo": {
            "name": "481-有事语音",
            "zhanli": 0,
            "hero": [
                4,
                41,
                35,
                7
            ]
        },
        "BInfo": {
            "name": "489-岁月易逝",
            "zhanli": 0,
            "hero": [
                13,
                1,
                5,
                41
            ]
        },
        "shengfuList": [
            3,
            1,
            2,
            2,
            3,
            2,
            2,
            1,
            3
        ]
    },
    {
        "id": 548,
        "no": 111604,
        "AInfo": {
            "name": "481-王某某",
            "zhanli": 0,
            "hero": [
                5,
                11,
                4,
                41
            ]
        },
        "BInfo": {
            "name": "481-一切都是梦",
            "zhanli": 0,
            "hero": [
                4,
                5,
                8,
                41
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 549,
        "no": 111605,
        "AInfo": {
            "name": "481-张三",
            "zhanli": 0,
            "hero": [
                6,
                22,
                13,
                39
            ]
        },
        "BInfo": {
            "name": "481-星辰",
            "zhanli": 0,
            "hero": [
                11,
                3,
                4,
                29
            ]
        },
        "shengfuList": [
            1,
            4,
            1,
            4,
            1,
            4,
            2,
            4
        ]
    },
    {
        "id": 550,
        "no": 111606,
        "AInfo": {
            "name": "481-有事语音",
            "zhanli": 0,
            "hero": [
                4,
                41,
                35,
                7
            ]
        },
        "BInfo": {
            "name": "481-王某某",
            "zhanli": 0,
            "hero": [
                5,
                11,
                4,
                41
            ]
        },
        "shengfuList": [
            2,
            1,
            1,
            2,
            2,
            2,
            1,
            2
        ]
    },
    {
        "id": 551,
        "no": 111607,
        "AInfo": {
            "name": "481-张三",
            "zhanli": 0,
            "hero": [
                6,
                22,
                13,
                39
            ]
        },
        "BInfo": {
            "name": "481-有事语音",
            "zhanli": 0,
            "hero": [
                4,
                41,
                35,
                7
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 552,
        "no": 111608,
        "AInfo": {
            "name": "481-星辰",
            "zhanli": 0,
            "hero": [
                11,
                3,
                4,
                29
            ]
        },
        "BInfo": {
            "name": "481-王某某",
            "zhanli": 0,
            "hero": [
                5,
                11,
                4,
                41
            ]
        },
        "shengfuList": [
            4,
            3,
            1,
            4,
            4,
            3,
            2,
            4
        ]
    },
    {
        "id": 553,
        "no": 120101,
        "AInfo": {
            "name": "49-ZCY",
            "zhanli": 7,
            "hero": [
                7,
                4,
                33,
                17
            ]
        },
        "BInfo": {
            "name": "22-塔罗会愚者",
            "zhanli": 6,
            "hero": [
                30,
                7,
                27,
                40
            ]
        },
        "shengfuList": [
            3,
            1,
            2,
            2,
            3,
            1,
            1
        ]
    },
    {
        "id": 554,
        "no": 120102,
        "AInfo": {
            "name": "12-叶某人",
            "zhanli": 7,
            "hero": [
                4,
                35,
                38,
                33
            ]
        },
        "BInfo": {
            "name": "50-Mr",
            "zhanli": 7,
            "hero": [
                4,
                3,
                11,
                17
            ]
        },
        "shengfuList": [
            1,
            2,
            2,
            2,
            1,
            2,
            1,
            1,
            2
        ]
    },
    {
        "id": 555,
        "no": 120103,
        "AInfo": {
            "name": "27-热血战歌",
            "zhanli": 9,
            "hero": [
                3,
                34,
                36,
                40
            ]
        },
        "BInfo": {
            "name": "43-闹笑话的绅士",
            "zhanli": 7,
            "hero": [
                4,
                35,
                3,
                7
            ]
        },
        "shengfuList": [
            1,
            2,
            1,
            2,
            2,
            1,
            1,
            1
        ]
    },
    {
        "id": 556,
        "no": 120104,
        "AInfo": {
            "name": "26-狗宁",
            "zhanli": 9,
            "hero": [
                33,
                4,
                7,
                35
            ]
        },
        "BInfo": {
            "name": "41-fat",
            "zhanli": 8,
            "hero": [
                5,
                4,
                38,
                41
            ]
        },
        "shengfuList": [
            1,
            2,
            1,
            2,
            2,
            2,
            1,
            2
        ]
    },
    {
        "id": 585,
        "no": 120105,
        "AInfo": {
            "name": "49-ZCY",
            "zhanli": 7,
            "hero": [
                7,
                4,
                33,
                17
            ]
        },
        "BInfo": {
            "name": "50-Mr",
            "zhanli": 7,
            "hero": [
                4,
                3,
                11,
                17
            ]
        },
        "shengfuList": [
            2,
            1,
            2,
            1,
            2,
            1,
            1,
            1
        ]
    },
    {
        "id": 586,
        "no": 120106,
        "AInfo": {
            "name": "27-热血战歌",
            "zhanli": 9,
            "hero": [
                3,
                34,
                36,
                40
            ]
        },
        "BInfo": {
            "name": "41-fat",
            "zhanli": 8,
            "hero": [
                5,
                4,
                38,
                41
            ]
        },
        "shengfuList": [
            2,
            2,
            2,
            2,
            1,
            1,
            1,
            2
        ]
    },
    {
        "id": 601,
        "no": 120107,
        "AInfo": {
            "name": "50-Mr",
            "zhanli": 7,
            "hero": [
                4,
                3,
                11,
                17
            ]
        },
        "BInfo": {
            "name": "27-热血战歌",
            "zhanli": 9,
            "hero": [
                3,
                34,
                36,
                40
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 609,
        "no": 120108,
        "AInfo": {
            "name": "49-ZCY",
            "zhanli": 7,
            "hero": [
                7,
                4,
                33,
                17
            ]
        },
        "BInfo": {
            "name": "41-fat",
            "zhanli": 8,
            "hero": [
                5,
                4,
                38,
                41
            ]
        },
        "shengfuList": [
            2,
            1,
            1,
            1,
            2,
            2,
            2,
            2
        ]
    },
    {
        "id": 557,
        "no": 120201,
        "AInfo": {
            "name": "69-伴宫星自",
            "zhanli": 9,
            "hero": [
                5,
                4,
                7,
                41
            ]
        },
        "BInfo": {
            "name": "75-倪",
            "zhanli": 6,
            "hero": [
                3,
                40,
                34,
                36
            ]
        },
        "shengfuList": [
            3,
            3,
            3,
            3,
            3
        ]
    },
    {
        "id": 558,
        "no": 120202,
        "AInfo": {
            "name": "75-Luo",
            "zhanli": 7,
            "hero": [
                13,
                30,
                22,
                6
            ]
        },
        "BInfo": {
            "name": "119-逆光 逐",
            "zhanli": 6,
            "hero": [
                6,
                13,
                5,
                1
            ]
        },
        "shengfuList": [
            1,
            2,
            1,
            1,
            2,
            1,
            2,
            1
        ]
    },
    {
        "id": 559,
        "no": 120203,
        "AInfo": {
            "name": "69-卓一塑业",
            "zhanli": 9,
            "hero": [
                4,
                5,
                41,
                13
            ]
        },
        "BInfo": {
            "name": "99-河中山",
            "zhanli": 7,
            "hero": [
                34,
                3,
                40,
                27
            ]
        },
        "shengfuList": [
            2,
            2,
            2,
            1,
            1,
            2,
            2
        ]
    },
    {
        "id": 560,
        "no": 120204,
        "AInfo": {
            "name": "117-不过须臾",
            "zhanli": 8,
            "hero": [
                25,
                3,
                20,
                16
            ]
        },
        "BInfo": {
            "name": "101-大土",
            "zhanli": 7,
            "hero": [
                3,
                40,
                34,
                36
            ]
        },
        "shengfuList": [
            2,
            3,
            1,
            1,
            2,
            3,
            1
        ]
    },
    {
        "id": 587,
        "no": 120205,
        "AInfo": {
            "name": "69-伴宫星自",
            "zhanli": 9,
            "hero": [
                5,
                4,
                7,
                41
            ]
        },
        "BInfo": {
            "name": "75-Luo",
            "zhanli": 7,
            "hero": [
                13,
                30,
                22,
                6
            ]
        },
        "shengfuList": [
            2,
            3,
            1,
            1,
            1,
            3
        ]
    },
    {
        "id": 588,
        "no": 120206,
        "AInfo": {
            "name": "99-河中山",
            "zhanli": 7,
            "hero": [
                34,
                3,
                40,
                27
            ]
        },
        "BInfo": {
            "name": "117-不过须臾",
            "zhanli": 8,
            "hero": [
                25,
                3,
                20,
                16
            ]
        },
        "shengfuList": [
            2,
            1,
            2,
            1,
            2,
            1,
            1,
            2,
            1
        ]
    },
    {
        "id": 602,
        "no": 120207,
        "AInfo": {
            "name": "75-Luo",
            "zhanli": 7,
            "hero": [
                13,
                30,
                22,
                6
            ]
        },
        "BInfo": {
            "name": "117-不过须臾",
            "zhanli": 8,
            "hero": [
                25,
                3,
                20,
                16
            ]
        },
        "shengfuList": [
            1,
            4,
            2,
            1,
            2,
            4,
            2
        ]
    },
    {
        "id": 610,
        "no": 120208,
        "AInfo": {
            "name": "69-伴宫星自",
            "zhanli": 9,
            "hero": [
                5,
                4,
                7,
                41
            ]
        },
        "BInfo": {
            "name": "99-河中山",
            "zhanli": 7,
            "hero": [
                34,
                3,
                40,
                27
            ]
        },
        "shengfuList": [
            2,
            2,
            1,
            3,
            1,
            1,
            1
        ]
    },
    {
        "id": 561,
        "no": 120301,
        "AInfo": {
            "name": "129-旧城之下",
            "zhanli": 7,
            "hero": [
                25,
                13,
                1,
                15
            ]
        },
        "BInfo": {
            "name": "149-企鹅",
            "zhanli": 6,
            "hero": [
                5,
                38,
                41,
                11
            ]
        },
        "shengfuList": [
            2,
            2,
            2,
            2,
            2
        ]
    },
    {
        "id": 562,
        "no": 120302,
        "AInfo": {
            "name": "144-zwy",
            "zhanli": 9,
            "hero": [
                4,
                15,
                25,
                5
            ]
        },
        "BInfo": {
            "name": "157-#",
            "zhanli": 6,
            "hero": [
                5,
                41,
                1,
                13
            ]
        },
        "shengfuList": [
            3,
            2,
            3,
            3,
            3,
            1
        ]
    },
    {
        "id": 563,
        "no": 120303,
        "AInfo": {
            "name": "148-大核桃",
            "zhanli": 6,
            "hero": [
                37,
                32,
                3,
                22
            ]
        },
        "BInfo": {
            "name": "170-阿源",
            "zhanli": 9,
            "hero": [
                4,
                5,
                23,
                7
            ]
        },
        "shengfuList": [
            1,
            2,
            1,
            1,
            2,
            2,
            1,
            2,
            2
        ]
    },
    {
        "id": 564,
        "no": 120304,
        "AInfo": {
            "name": "159-Jason",
            "zhanli": 7,
            "hero": [
                5,
                41,
                4,
                1
            ]
        },
        "BInfo": {
            "name": "166-阿白",
            "zhanli": 6,
            "hero": [
                36,
                9,
                2,
                10
            ]
        },
        "shengfuList": [
            2,
            2,
            2,
            1,
            1,
            1,
            1,
            2,
            1
        ]
    },
    {
        "id": 589,
        "no": 120305,
        "AInfo": {
            "name": "149-企鹅",
            "zhanli": 6,
            "hero": [
                5,
                38,
                41,
                11
            ]
        },
        "BInfo": {
            "name": "144-zwy",
            "zhanli": 9,
            "hero": [
                4,
                15,
                25,
                5
            ]
        },
        "shengfuList": [
            1,
            1,
            1,
            4,
            2,
            2,
            1,
            4,
            1
        ]
    },
    {
        "id": 590,
        "no": 120306,
        "AInfo": {
            "name": "170-阿源",
            "zhanli": 9,
            "hero": [
                4,
                5,
                23,
                7
            ]
        },
        "BInfo": {
            "name": "159-Jason",
            "zhanli": 7,
            "hero": [
                5,
                41,
                4,
                1
            ]
        },
        "shengfuList": [
            1,
            1,
            2,
            2,
            1,
            1,
            1
        ]
    },
    {
        "id": 603,
        "no": 120307,
        "AInfo": {
            "name": "144-zwy",
            "zhanli": 9,
            "hero": [
                4,
                15,
                25,
                5
            ]
        },
        "BInfo": {
            "name": "159-Jason",
            "zhanli": 7,
            "hero": [
                5,
                41,
                4,
                1
            ]
        },
        "shengfuList": [
            2,
            1,
            2,
            2,
            2,
            1,
            2
        ]
    },
    {
        "id": 611,
        "no": 120308,
        "AInfo": {
            "name": "149-企鹅",
            "zhanli": 6,
            "hero": [
                5,
                38,
                41,
                11
            ]
        },
        "BInfo": {
            "name": "170-阿源",
            "zhanli": 9,
            "hero": [
                4,
                5,
                23,
                7
            ]
        },
        "shengfuList": [
            1,
            2,
            4,
            4,
            2,
            2
        ]
    },
    {
        "id": 565,
        "no": 120401,
        "AInfo": {
            "name": "200-镇魂CSI",
            "zhanli": 8,
            "hero": [
                29,
                3,
                7,
                4
            ]
        },
        "BInfo": {
            "name": "206-电量不足",
            "zhanli": 7,
            "hero": [
                25,
                5,
                3,
                11
            ]
        },
        "shengfuList": [
            2,
            1,
            1,
            2,
            2,
            1,
            2,
            2
        ]
    },
    {
        "id": 566,
        "no": 120402,
        "AInfo": {
            "name": "208-杀破猪",
            "zhanli": 7,
            "hero": [
                30,
                2,
                22,
                37
            ]
        },
        "BInfo": {
            "name": "193-泡泡跑得快",
            "zhanli": 4,
            "hero": [
                11,
                16,
                17,
                3
            ]
        },
        "shengfuList": [
            2,
            3,
            1,
            1,
            2,
            1,
            2,
            1
        ]
    },
    {
        "id": 567,
        "no": 120403,
        "AInfo": {
            "name": "200-黑曜",
            "zhanli": 5,
            "hero": [
                2,
                22,
                37,
                6
            ]
        },
        "BInfo": {
            "name": "234-湖北中和信合",
            "zhanli": 9,
            "hero": [
                5,
                4,
                41,
                7
            ]
        },
        "shengfuList": [
            4,
            4,
            4,
            4,
            4
        ]
    },
    {
        "id": 568,
        "no": 120404,
        "AInfo": {
            "name": "221-阿玛尼",
            "zhanli": 4,
            "hero": [
                7,
                16,
                17,
                4
            ]
        },
        "BInfo": {
            "name": "194-On鸩",
            "zhanli": 4,
            "hero": [
                29,
                9,
                36,
                11
            ]
        },
        "shengfuList": [
            2,
            4,
            2,
            1,
            1,
            4,
            2
        ]
    },
    {
        "id": 591,
        "no": 120405,
        "AInfo": {
            "name": "206-电量不足",
            "zhanli": 7,
            "hero": [
                25,
                5,
                3,
                11
            ]
        },
        "BInfo": {
            "name": "208-杀破猪",
            "zhanli": 7,
            "hero": [
                30,
                2,
                22,
                37
            ]
        },
        "shengfuList": [
            1,
            1,
            2,
            1,
            1,
            1
        ]
    },
    {
        "id": 592,
        "no": 120406,
        "AInfo": {
            "name": "234-湖北中和信合",
            "zhanli": 9,
            "hero": [
                5,
                4,
                41,
                7
            ]
        },
        "BInfo": {
            "name": "194-On鸩",
            "zhanli": 4,
            "hero": [
                29,
                9,
                36,
                11
            ]
        },
        "shengfuList": [
            3,
            2,
            3,
            3,
            3,
            3
        ]
    },
    {
        "id": 604,
        "no": 120407,
        "AInfo": {
            "name": "208-杀破猪",
            "zhanli": 7,
            "hero": [
                30,
                2,
                22,
                37
            ]
        },
        "BInfo": {
            "name": "194-On鸩",
            "zhanli": 4,
            "hero": [
                29,
                9,
                36,
                11
            ]
        },
        "shengfuList": [
            1,
            1,
            1,
            3,
            1
        ]
    },
    {
        "id": 612,
        "no": 120408,
        "AInfo": {
            "name": "206-电量不足",
            "zhanli": 7,
            "hero": [
                25,
                5,
                3,
                11
            ]
        },
        "BInfo": {
            "name": "234-湖北中和信合",
            "zhanli": 9,
            "hero": [
                5,
                4,
                41,
                7
            ]
        },
        "shengfuList": [
            2,
            2,
            1,
            2,
            2,
            2
        ]
    },
    {
        "id": 569,
        "no": 120501,
        "AInfo": {
            "name": "262-陈炜鹏",
            "zhanli": 7,
            "hero": [
                3,
                34,
                36,
                29
            ]
        },
        "BInfo": {
            "name": "318-舔马腚",
            "zhanli": 6,
            "hero": [
                6,
                5,
                13,
                4
            ]
        },
        "shengfuList": [
            2,
            2,
            1,
            3,
            1,
            1,
            1
        ]
    },
    {
        "id": 570,
        "no": 120502,
        "AInfo": {
            "name": "296-听故事的人",
            "zhanli": 4,
            "hero": [
                2,
                3,
                34,
                22
            ]
        },
        "BInfo": {
            "name": "281-太阳出来了",
            "zhanli": 7,
            "hero": [
                41,
                5,
                3,
                1
            ]
        },
        "shengfuList": [
            4,
            2,
            2,
            1,
            4,
            2
        ]
    },
    {
        "id": 571,
        "no": 120503,
        "AInfo": {
            "name": "277-橘子来了",
            "zhanli": 5,
            "hero": [
                2,
                22,
                42,
                10
            ]
        },
        "BInfo": {
            "name": "320-马甲",
            "zhanli": 6,
            "hero": [
                37,
                30,
                2,
                22
            ]
        },
        "shengfuList": [
            1,
            1,
            1,
            4,
            2,
            2,
            2,
            4
        ]
    },
    {
        "id": 572,
        "no": 120504,
        "AInfo": {
            "name": "281-惊蛰",
            "zhanli": 6,
            "hero": [
                1,
                5,
                41,
                4
            ]
        },
        "BInfo": {
            "name": "292-舒适圈",
            "zhanli": 7,
            "hero": [
                4,
                7,
                33,
                35
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 593,
        "no": 120505,
        "AInfo": {
            "name": "262-陈炜鹏",
            "zhanli": 7,
            "hero": [
                3,
                34,
                36,
                29
            ]
        },
        "BInfo": {
            "name": "281-太阳出来了",
            "zhanli": 7,
            "hero": [
                41,
                5,
                3,
                1
            ]
        },
        "shengfuList": [
            1,
            2,
            2,
            1,
            1,
            1,
            2,
            1
        ]
    },
    {
        "id": 594,
        "no": 120506,
        "AInfo": {
            "name": "320-马甲",
            "zhanli": 6,
            "hero": [
                37,
                30,
                2,
                22
            ]
        },
        "BInfo": {
            "name": "292-舒适圈",
            "zhanli": 7,
            "hero": [
                4,
                7,
                33,
                35
            ]
        },
        "shengfuList": [
            2,
            2,
            2,
            1,
            1,
            2,
            1,
            1,
            1
        ]
    },
    {
        "id": 605,
        "no": 120507,
        "AInfo": {
            "name": "281-太阳出来了",
            "zhanli": 7,
            "hero": [
                41,
                5,
                3,
                1
            ]
        },
        "BInfo": {
            "name": "292-舒适圈",
            "zhanli": 7,
            "hero": [
                4,
                7,
                33,
                35
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 613,
        "no": 120508,
        "AInfo": {
            "name": "262-陈炜鹏",
            "zhanli": 7,
            "hero": [
                3,
                34,
                36,
                29
            ]
        },
        "BInfo": {
            "name": "320-马甲",
            "zhanli": 6,
            "hero": [
                37,
                30,
                2,
                22
            ]
        },
        "shengfuList": [
            1,
            3,
            2,
            1,
            2,
            3,
            2,
            1
        ]
    },
    {
        "id": 573,
        "no": 120601,
        "AInfo": {
            "name": "369-一见如故...",
            "zhanli": 6,
            "hero": [
                3,
                34,
                25,
                36
            ]
        },
        "BInfo": {
            "name": "354-sky",
            "zhanli": 7,
            "hero": [
                5,
                41,
                1,
                11
            ]
        },
        "shengfuList": [
            4,
            4,
            1,
            4,
            4,
            4
        ]
    },
    {
        "id": 574,
        "no": 120602,
        "AInfo": {
            "name": "354-无语到没话说",
            "zhanli": 8,
            "hero": [
                5,
                41,
                11,
                4
            ]
        },
        "BInfo": {
            "name": "340-暗影",
            "zhanli": 6,
            "hero": [
                2,
                22,
                30,
                37
            ]
        },
        "shengfuList": [
            1,
            1,
            1,
            3,
            1
        ]
    },
    {
        "id": 575,
        "no": 120603,
        "AInfo": {
            "name": "337-入眼",
            "zhanli": 7,
            "hero": [
                5,
                41,
                11,
                4
            ]
        },
        "BInfo": {
            "name": "354-洎信",
            "zhanli": 7,
            "hero": [
                6,
                37,
                32,
                22
            ]
        },
        "shengfuList": [
            2,
            2,
            2,
            1,
            1,
            2,
            1,
            1,
            1
        ]
    },
    {
        "id": 576,
        "no": 120604,
        "AInfo": {
            "name": "337-入眼",
            "zhanli": 6,
            "hero": [
                38,
                29,
                4,
                41
            ]
        },
        "BInfo": {
            "name": "354-柴腾凯",
            "zhanli": 6,
            "hero": [
                5,
                1,
                41,
                11
            ]
        },
        "shengfuList": [
            1,
            1,
            1,
            2,
            1,
            2,
            1
        ]
    },
    {
        "id": 595,
        "no": 120605,
        "AInfo": {
            "name": "354-sky",
            "zhanli": 7,
            "hero": [
                5,
                41,
                1,
                11
            ]
        },
        "BInfo": {
            "name": "354-无语到没话说",
            "zhanli": 8,
            "hero": [
                5,
                41,
                11,
                4
            ]
        },
        "shengfuList": [
            1,
            1,
            1,
            1,
            2,
            2,
            2,
            2,
            1
        ]
    },
    {
        "id": 596,
        "no": 120606,
        "AInfo": {
            "name": "337-入眼",
            "zhanli": 7,
            "hero": [
                5,
                41,
                11,
                4
            ]
        },
        "BInfo": {
            "name": "337-入眼",
            "zhanli": 6,
            "hero": [
                38,
                29,
                4,
                41
            ]
        },
        "shengfuList": [
            1,
            2,
            1,
            1,
            1,
            2,
            1
        ]
    },
    {
        "id": 606,
        "no": 120607,
        "AInfo": {
            "name": "354-无语到没话说",
            "zhanli": 8,
            "hero": [
                5,
                41,
                11,
                4
            ]
        },
        "BInfo": {
            "name": "337-入眼",
            "zhanli": 6,
            "hero": [
                38,
                29,
                4,
                41
            ]
        },
        "shengfuList": [
            2,
            1,
            2,
            1,
            2,
            1,
            1,
            1
        ]
    },
    {
        "id": 614,
        "no": 120608,
        "AInfo": {
            "name": "354-sky",
            "zhanli": 7,
            "hero": [
                5,
                41,
                1,
                11
            ]
        },
        "BInfo": {
            "name": "337-入眼",
            "zhanli": 7,
            "hero": [
                5,
                41,
                11,
                4
            ]
        },
        "shengfuList": [
            1,
            2,
            2,
            1,
            2,
            1,
            1,
            1
        ]
    },
    {
        "id": 577,
        "no": 120701,
        "AInfo": {
            "name": "395-豹米花",
            "zhanli": 6,
            "hero": [
                5,
                11,
                41,
                4
            ]
        },
        "BInfo": {
            "name": "397-独眼King",
            "zhanli": 7,
            "hero": [
                4,
                28,
                35,
                7
            ]
        },
        "shengfuList": [
            1,
            2,
            1,
            3,
            2,
            2,
            2,
            3,
            2
        ]
    },
    {
        "id": 578,
        "no": 120702,
        "AInfo": {
            "name": "393-一轮明月",
            "zhanli": 8,
            "hero": [
                3,
                34,
                29,
                4
            ]
        },
        "BInfo": {
            "name": "439-湗潇",
            "zhanli": 6,
            "hero": [
                5,
                11,
                41,
                4
            ]
        },
        "shengfuList": [
            3,
            3,
            3,
            3,
            3
        ]
    },
    {
        "id": 579,
        "no": 120703,
        "AInfo": {
            "name": "385-WO笑笑",
            "zhanli": 6,
            "hero": [
                4,
                7,
                5,
                41
            ]
        },
        "BInfo": {
            "name": "385-巴斯光年",
            "zhanli": 5,
            "hero": [
                5,
                15,
                41,
                4
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 580,
        "no": 120704,
        "AInfo": {
            "name": "398-一只奶黄包",
            "zhanli": 8,
            "hero": [
                3,
                37,
                40,
                17
            ]
        },
        "BInfo": {
            "name": "417-建峰",
            "zhanli": 6,
            "hero": [
                3,
                34,
                25,
                36
            ]
        },
        "shengfuList": [
            3,
            3,
            3,
            3,
            3
        ]
    },
    {
        "id": 597,
        "no": 120705,
        "AInfo": {
            "name": "397-独眼King",
            "zhanli": 7,
            "hero": [
                4,
                28,
                35,
                7
            ]
        },
        "BInfo": {
            "name": "393-一轮明月",
            "zhanli": 8,
            "hero": [
                3,
                34,
                29,
                4
            ]
        },
        "shengfuList": [
            2,
            2,
            2,
            2,
            1,
            2
        ]
    },
    {
        "id": 598,
        "no": 120706,
        "AInfo": {
            "name": "385-WO笑笑",
            "zhanli": 6,
            "hero": [
                4,
                7,
                5,
                41
            ]
        },
        "BInfo": {
            "name": "398-一只奶黄包",
            "zhanli": 8,
            "hero": [
                3,
                37,
                40,
                17
            ]
        },
        "shengfuList": [
            1,
            4,
            1,
            1,
            2,
            4,
            2,
            1,
            2
        ]
    },
    {
        "id": 607,
        "no": 120707,
        "AInfo": {
            "name": "397-独眼King",
            "zhanli": 7,
            "hero": [
                4,
                28,
                35,
                7
            ]
        },
        "BInfo": {
            "name": "385-WO笑笑",
            "zhanli": 6,
            "hero": [
                4,
                7,
                5,
                41
            ]
        },
        "shengfuList": [
            1,
            1,
            1,
            2,
            1,
            1
        ]
    },
    {
        "id": 615,
        "no": 120708,
        "AInfo": {
            "name": "393-一轮明月",
            "zhanli": 8,
            "hero": [
                3,
                34,
                29,
                4
            ]
        },
        "BInfo": {
            "name": "398-一只奶黄包",
            "zhanli": 8,
            "hero": [
                3,
                37,
                40,
                17
            ]
        },
        "shengfuList": [
            2,
            1,
            1,
            1,
            1,
            1
        ]
    },
    {
        "id": 581,
        "no": 120801,
        "AInfo": {
            "name": "481-星辰",
            "zhanli": 6,
            "hero": [
                3,
                4,
                35,
                7
            ]
        },
        "BInfo": {
            "name": "505-无情",
            "zhanli": 5,
            "hero": [
                1,
                5,
                19,
                15
            ]
        },
        "shengfuList": [
            1,
            3,
            3,
            2,
            2,
            3,
            3
        ]
    },
    {
        "id": 582,
        "no": 120802,
        "AInfo": {
            "name": "481-王某某",
            "zhanli": 6,
            "hero": [
                5,
                11,
                4,
                41
            ]
        },
        "BInfo": {
            "name": "475-随便",
            "zhanli": 6,
            "hero": [
                33,
                4,
                35,
                7
            ]
        },
        "shengfuList": [
            3,
            2,
            1,
            3,
            3,
            1
        ]
    },
    {
        "id": 583,
        "no": 120803,
        "AInfo": {
            "name": "468-9527",
            "zhanli": 7,
            "hero": [
                5,
                4,
                41,
                37
            ]
        },
        "BInfo": {
            "name": "467-小助手",
            "zhanli": 6,
            "hero": [
                30,
                34,
                40,
                36
            ]
        },
        "shengfuList": [
            1,
            3,
            3,
            3,
            2,
            3
        ]
    },
    {
        "id": 584,
        "no": 120804,
        "AInfo": {
            "name": "467-寂风",
            "zhanli": 7,
            "hero": [
                4,
                5,
                41,
                38
            ]
        },
        "BInfo": {
            "name": "453-生",
            "zhanli": 5,
            "hero": [
                4,
                29,
                38,
                41
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 599,
        "no": 120805,
        "AInfo": {
            "name": "481-星辰",
            "zhanli": 6,
            "hero": [
                3,
                4,
                35,
                7
            ]
        },
        "BInfo": {
            "name": "481-王某某",
            "zhanli": 6,
            "hero": [
                5,
                11,
                4,
                41
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 600,
        "no": 120806,
        "AInfo": {
            "name": "468-9527",
            "zhanli": 7,
            "hero": [
                5,
                4,
                41,
                37
            ]
        },
        "BInfo": {
            "name": "467-寂风",
            "zhanli": 7,
            "hero": [
                4,
                5,
                41,
                38
            ]
        },
        "shengfuList": [
            1,
            2,
            1,
            1,
            1,
            1
        ]
    },
    {
        "id": 608,
        "no": 120807,
        "AInfo": {
            "name": "481-星辰",
            "zhanli": 6,
            "hero": [
                3,
                4,
                35,
                7
            ]
        },
        "BInfo": {
            "name": "467-寂风",
            "zhanli": 7,
            "hero": [
                4,
                5,
                41,
                38
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 616,
        "no": 120808,
        "AInfo": {
            "name": "481-王某某",
            "zhanli": 6,
            "hero": [
                5,
                11,
                4,
                41
            ]
        },
        "BInfo": {
            "name": "468-9527",
            "zhanli": 7,
            "hero": [
                5,
                4,
                41,
                37
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 617,
        "no": 130101,
        "AInfo": {
            "name": "21-无名",
            "zhanli": 0,
            "hero": [
                7,
                4,
                5,
                13
            ]
        },
        "BInfo": {
            "name": "27-热血战歌",
            "zhanli": 0,
            "hero": [
                3,
                36,
                34,
                14
            ]
        },
        "shengfuList": [
            2,
            2,
            2,
            2,
            2
        ]
    },
    {
        "id": 618,
        "no": 130102,
        "AInfo": {
            "name": "22-塔罗会愚者",
            "zhanli": 0,
            "hero": [
                7,
                27,
                3,
                40
            ]
        },
        "BInfo": {
            "name": "28-恶魔猎手",
            "zhanli": 0,
            "hero": [
                1,
                19,
                5,
                13
            ]
        },
        "shengfuList": [
            2,
            1,
            1,
            1,
            1,
            1
        ]
    },
    {
        "id": 619,
        "no": 130103,
        "AInfo": {
            "name": "19-孙",
            "zhanli": 0,
            "hero": [
                13,
                5,
                41,
                1
            ]
        },
        "BInfo": {
            "name": "12-叶某人",
            "zhanli": 0,
            "hero": [
                4,
                35,
                38,
                33
            ]
        },
        "shengfuList": [
            2,
            1,
            2,
            2,
            2,
            1,
            2
        ]
    },
    {
        "id": 620,
        "no": 130104,
        "AInfo": {
            "name": "31-冰翼",
            "zhanli": 0,
            "hero": [
                6,
                13,
                22,
                5
            ]
        },
        "BInfo": {
            "name": "26-狗宁",
            "zhanli": 0,
            "hero": [
                4,
                7,
                33,
                35
            ]
        },
        "shengfuList": [
            2,
            2,
            2,
            1,
            2,
            2
        ]
    },
    {
        "id": 621,
        "no": 130105,
        "AInfo": {
            "name": "27-热血战歌",
            "zhanli": 0,
            "hero": [
                3,
                36,
                34,
                14
            ]
        },
        "BInfo": {
            "name": "22-塔罗会愚者",
            "zhanli": 0,
            "hero": [
                7,
                27,
                3,
                40
            ]
        },
        "shengfuList": [
            2,
            1,
            1,
            2,
            1,
            1,
            2,
            1
        ]
    },
    {
        "id": 622,
        "no": 130106,
        "AInfo": {
            "name": "12-叶某人",
            "zhanli": 0,
            "hero": [
                4,
                35,
                38,
                33
            ]
        },
        "BInfo": {
            "name": "26-狗宁",
            "zhanli": 0,
            "hero": [
                4,
                7,
                33,
                35
            ]
        },
        "shengfuList": [
            4,
            4,
            4,
            4,
            4
        ]
    },
    {
        "id": 623,
        "no": 130107,
        "AInfo": {
            "name": "22-塔罗会愚者",
            "zhanli": 0,
            "hero": [
                7,
                27,
                3,
                40
            ]
        },
        "BInfo": {
            "name": "12-叶某人",
            "zhanli": 0,
            "hero": [
                4,
                35,
                38,
                33
            ]
        },
        "shengfuList": [
            1,
            1,
            2,
            1,
            1,
            2,
            2,
            1
        ]
    },
    {
        "id": 624,
        "no": 130108,
        "AInfo": {
            "name": "27-热血战歌",
            "zhanli": 0,
            "hero": [
                3,
                36,
                34,
                14
            ]
        },
        "BInfo": {
            "name": "26-狗宁",
            "zhanli": 0,
            "hero": [
                4,
                7,
                33,
                35
            ]
        },
        "shengfuList": [
            2,
            2,
            1,
            4,
            1,
            2,
            1,
            4
        ]
    },
    {
        "id": 625,
        "no": 130201,
        "AInfo": {
            "name": "56-颜",
            "zhanli": 0,
            "hero": [
                34,
                3,
                17,
                32
            ]
        },
        "BInfo": {
            "name": "43-不如氪金",
            "zhanli": 0,
            "hero": [
                4,
                7,
                23,
                5
            ]
        },
        "shengfuList": [
            4,
            4,
            4,
            4,
            4
        ]
    },
    {
        "id": 626,
        "no": 130202,
        "AInfo": {
            "name": "49-ZCY",
            "zhanli": 0,
            "hero": [
                4,
                35,
                33,
                7
            ]
        },
        "BInfo": {
            "name": "41-异界淘金者",
            "zhanli": 0,
            "hero": [
                4,
                5,
                38,
                41
            ]
        },
        "shengfuList": [
            2,
            2,
            1,
            1,
            1,
            2,
            1,
            1
        ]
    },
    {
        "id": 627,
        "no": 130203,
        "AInfo": {
            "name": "50-Mr",
            "zhanli": 0,
            "hero": [
                4,
                11,
                17,
                3
            ]
        },
        "BInfo": {
            "name": "43-闹笑话的绅士",
            "zhanli": 0,
            "hero": [
                4,
                3,
                35,
                7
            ]
        },
        "shengfuList": [
            0
        ]
    },
    {
        "id": 628,
        "no": 130204,
        "AInfo": {
            "name": "48-果汁",
            "zhanli": 0,
            "hero": [
                36,
                34,
                3,
                14
            ]
        },
        "BInfo": {
            "name": "64-=",
            "zhanli": 0,
            "hero": [
                38,
                22,
                29,
                40
            ]
        },
        "shengfuList": [
            4,
            1,
            3,
            4,
            4,
            2
        ]
    },
    {
        "id": 629,
        "no": 130205,
        "AInfo": {
            "name": "43-不如氪金",
            "zhanli": 0,
            "hero": [
                4,
                7,
                23,
                5
            ]
        },
        "BInfo": {
            "name": "49-ZCY",
            "zhanli": 0,
            "hero": [
                4,
                35,
                33,
                7
            ]
        },
        "shengfuList": [
            1,
            1,
            2,
            2,
            1,
            2,
            2,
            1,
            1
        ]
    },
    {
        "id": 630,
        "no": 130206,
        "AInfo": {
            "name": "43-闹笑话的绅士",
            "zhanli": 0,
            "hero": [
                4,
                3,
                35,
                7
            ]
        },
        "BInfo": {
            "name": "64-=",
            "zhanli": 0,
            "hero": [
                38,
                22,
                29,
                40
            ]
        },
        "shengfuList": [
            1,
            1,
            1,
            3,
            1
        ]
    },
    {
        "id": 631,
        "no": 130207,
        "AInfo": {
            "name": "49-ZCY",
            "zhanli": 0,
            "hero": [
                4,
                35,
                33,
                7
            ]
        },
        "BInfo": {
            "name": "64-=",
            "zhanli": 0,
            "hero": [
                38,
                22,
                29,
                40
            ]
        },
        "shengfuList": [
            2,
            1,
            1,
            3,
            2,
            1,
            2,
            3
        ]
    },
    {
        "id": 632,
        "no": 130208,
        "AInfo": {
            "name": "43-不如氪金",
            "zhanli": 0,
            "hero": [
                4,
                7,
                23,
                5
            ]
        },
        "BInfo": {
            "name": "43-闹笑话的绅士",
            "zhanli": 0,
            "hero": [
                4,
                3,
                35,
                7
            ]
        },
        "shengfuList": [
            2,
            1,
            1,
            1,
            1,
            2,
            1
        ]
    },
    {
        "id": 633,
        "no": 130301,
        "AInfo": {
            "name": "69-伴宫星自",
            "zhanli": 0,
            "hero": [
                4,
                5,
                41,
                7
            ]
        },
        "BInfo": {
            "name": "95-Atte",
            "zhanli": 0,
            "hero": [
                13,
                6,
                22,
                15
            ]
        },
        "shengfuList": [
            3,
            3,
            3,
            3,
            3
        ]
    },
    {
        "id": 634,
        "no": 130302,
        "AInfo": {
            "name": "81-风",
            "zhanli": 0,
            "hero": [
                22,
                2,
                9,
                37
            ]
        },
        "BInfo": {
            "name": "91-李果",
            "zhanli": 0,
            "hero": [
                6,
                13,
                1,
                37
            ]
        },
        "shengfuList": [
            4,
            4,
            4,
            4,
            4
        ]
    },
    {
        "id": 635,
        "no": 130303,
        "AInfo": {
            "name": "69-卓一塑业",
            "zhanli": 0,
            "hero": [
                4,
                41,
                5,
                13
            ]
        },
        "BInfo": {
            "name": "75-Luo",
            "zhanli": 0,
            "hero": [
                13,
                30,
                6,
                22
            ]
        },
        "shengfuList": [
            1,
            1,
            2,
            2,
            1,
            1,
            1
        ]
    },
    {
        "id": 636,
        "no": 130304,
        "AInfo": {
            "name": "68-秀颜阿金",
            "zhanli": 0,
            "hero": [
                40,
                30,
                22,
                37
            ]
        },
        "BInfo": {
            "name": "75-倪",
            "zhanli": 0,
            "hero": [
                3,
                40,
                34,
                36
            ]
        },
        "shengfuList": [
            2,
            1,
            2,
            2,
            2,
            2
        ]
    },
    {
        "id": 637,
        "no": 130305,
        "AInfo": {
            "name": "69-伴宫星自",
            "zhanli": 0,
            "hero": [
                4,
                5,
                41,
                7
            ]
        },
        "BInfo": {
            "name": "91-李果",
            "zhanli": 0,
            "hero": [
                6,
                13,
                1,
                37
            ]
        },
        "shengfuList": [
            1,
            2,
            1,
            1,
            1,
            1
        ]
    },
    {
        "id": 638,
        "no": 130306,
        "AInfo": {
            "name": "69-卓一塑业",
            "zhanli": 0,
            "hero": [
                4,
                41,
                5,
                13
            ]
        },
        "BInfo": {
            "name": "75-倪",
            "zhanli": 0,
            "hero": [
                3,
                40,
                34,
                36
            ]
        },
        "shengfuList": [
            3,
            3,
            3,
            3,
            3
        ]
    },
    {
        "id": 639,
        "no": 130307,
        "AInfo": {
            "name": "91-李果",
            "zhanli": 0,
            "hero": [
                6,
                13,
                1,
                37
            ]
        },
        "BInfo": {
            "name": "75-倪",
            "zhanli": 0,
            "hero": [
                3,
                40,
                34,
                36
            ]
        },
        "shengfuList": [
            3,
            3,
            3,
            3,
            3
        ]
    },
    {
        "id": 640,
        "no": 130308,
        "AInfo": {
            "name": "69-伴宫星自",
            "zhanli": 0,
            "hero": [
                4,
                5,
                41,
                7
            ]
        },
        "BInfo": {
            "name": "69-卓一塑业",
            "zhanli": 0,
            "hero": [
                4,
                41,
                5,
                13
            ]
        },
        "shengfuList": [
            1,
            3,
            2,
            3,
            2,
            3,
            1
        ]
    },
    {
        "id": 641,
        "no": 130401,
        "AInfo": {
            "name": "99-河中山",
            "zhanli": 0,
            "hero": [
                34,
                3,
                32,
                27
            ]
        },
        "BInfo": {
            "name": "127-南橘",
            "zhanli": 0,
            "hero": [
                9,
                34,
                36,
                40
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 642,
        "no": 130402,
        "AInfo": {
            "name": "101-谢光雄",
            "zhanli": 0,
            "hero": [
                9,
                34,
                36,
                14
            ]
        },
        "BInfo": {
            "name": "101-大土",
            "zhanli": 0,
            "hero": [
                3,
                34,
                36,
                40
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 643,
        "no": 130403,
        "AInfo": {
            "name": "117-不过须臾",
            "zhanli": 0,
            "hero": [
                3,
                20,
                25,
                16
            ]
        },
        "BInfo": {
            "name": "110-Z.W",
            "zhanli": 0,
            "hero": [
                25,
                15,
                20,
                1
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 644,
        "no": 130404,
        "AInfo": {
            "name": "118-風尘依旧",
            "zhanli": 0,
            "hero": [
                11,
                17,
                3,
                16
            ]
        },
        "BInfo": {
            "name": "124-蒋帆",
            "zhanli": 0,
            "hero": [
                6,
                5,
                1,
                13
            ]
        },
        "shengfuList": [
            1,
            3,
            1,
            2,
            1,
            2
        ]
    },
    {
        "id": 645,
        "no": 130405,
        "AInfo": {
            "name": "99-河中山",
            "zhanli": 0,
            "hero": [
                34,
                3,
                32,
                27
            ]
        },
        "BInfo": {
            "name": "101-大土",
            "zhanli": 0,
            "hero": [
                3,
                34,
                36,
                40
            ]
        },
        "shengfuList": [
            1,
            3,
            1,
            3,
            1
        ]
    },
    {
        "id": 646,
        "no": 130406,
        "AInfo": {
            "name": "117-不过须臾",
            "zhanli": 0,
            "hero": [
                3,
                20,
                25,
                16
            ]
        },
        "BInfo": {
            "name": "118-風尘依旧",
            "zhanli": 0,
            "hero": [
                11,
                17,
                3,
                16
            ]
        },
        "shengfuList": [
            1,
            1,
            3,
            1,
            2,
            2,
            3
        ]
    },
    {
        "id": 647,
        "no": 130407,
        "AInfo": {
            "name": "101-大土",
            "zhanli": 0,
            "hero": [
                3,
                34,
                36,
                40
            ]
        },
        "BInfo": {
            "name": "118-風尘依旧",
            "zhanli": 0,
            "hero": [
                11,
                17,
                3,
                16
            ]
        },
        "shengfuList": [
            2,
            2,
            1,
            4,
            1,
            1,
            2,
            4
        ]
    },
    {
        "id": 648,
        "no": 130408,
        "AInfo": {
            "name": "99-河中山",
            "zhanli": 0,
            "hero": [
                34,
                3,
                32,
                27
            ]
        },
        "BInfo": {
            "name": "117-不过须臾",
            "zhanli": 0,
            "hero": [
                3,
                20,
                25,
                16
            ]
        },
        "shengfuList": [
            1,
            1,
            2,
            2,
            2,
            2,
            1,
            2
        ]
    },
    {
        "id": 649,
        "no": 130501,
        "AInfo": {
            "name": "129-旧城之下",
            "zhanli": 0,
            "hero": [
                25,
                13,
                15,
                1
            ]
        },
        "BInfo": {
            "name": "157-#",
            "zhanli": 0,
            "hero": [
                5,
                41,
                1,
                13
            ]
        },
        "shengfuList": [
            2,
            2,
            1,
            2,
            1,
            2,
            1,
            1,
            2
        ]
    },
    {
        "id": 650,
        "no": 130502,
        "AInfo": {
            "name": "149-灰企鹅呆瓜",
            "zhanli": 0,
            "hero": [
                5,
                38,
                41,
                11
            ]
        },
        "BInfo": {
            "name": "146-KB",
            "zhanli": 0,
            "hero": [
                34,
                3,
                12,
                16
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 651,
        "no": 130503,
        "AInfo": {
            "name": "148-请叫我阿奎",
            "zhanli": 0,
            "hero": [
                38,
                34,
                40,
                29
            ]
        },
        "BInfo": {
            "name": "144-九霄环佩",
            "zhanli": 0,
            "hero": [
                4,
                7,
                41,
                5
            ]
        },
        "shengfuList": [
            4,
            4,
            4,
            4,
            4
        ]
    },
    {
        "id": 652,
        "no": 130504,
        "AInfo": {
            "name": "148-大核桃",
            "zhanli": 0,
            "hero": [
                37,
                3,
                32,
                22
            ]
        },
        "BInfo": {
            "name": "159-Jason",
            "zhanli": 0,
            "hero": [
                5,
                41,
                4,
                1
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 653,
        "no": 130505,
        "AInfo": {
            "name": "157-#",
            "zhanli": 0,
            "hero": [
                5,
                41,
                1,
                13
            ]
        },
        "BInfo": {
            "name": "146-KB",
            "zhanli": 0,
            "hero": [
                34,
                3,
                12,
                16
            ]
        },
        "shengfuList": [
            1,
            2,
            1,
            4,
            2,
            2,
            2
        ]
    },
    {
        "id": 654,
        "no": 130506,
        "AInfo": {
            "name": "144-九霄环佩",
            "zhanli": 0,
            "hero": [
                4,
                7,
                41,
                5
            ]
        },
        "BInfo": {
            "name": "148-大核桃",
            "zhanli": 0,
            "hero": [
                37,
                3,
                32,
                22
            ]
        },
        "shengfuList": [
            1,
            1,
            1,
            1,
            2,
            1
        ]
    },
    {
        "id": 655,
        "no": 130507,
        "AInfo": {
            "name": "157-#",
            "zhanli": 0,
            "hero": [
                5,
                41,
                1,
                13
            ]
        },
        "BInfo": {
            "name": "148-大核桃",
            "zhanli": 0,
            "hero": [
                37,
                3,
                32,
                22
            ]
        },
        "shengfuList": [
            2,
            1,
            1,
            1,
            2,
            2,
            2,
            1,
            1
        ]
    },
    {
        "id": 656,
        "no": 130508,
        "AInfo": {
            "name": "146-KB",
            "zhanli": 0,
            "hero": [
                34,
                3,
                12,
                16
            ]
        },
        "BInfo": {
            "name": "144-九霄环佩",
            "zhanli": 0,
            "hero": [
                4,
                7,
                41,
                5
            ]
        },
        "shengfuList": [
            2,
            2,
            4,
            1,
            1,
            2,
            4
        ]
    },
    {
        "id": 657,
        "no": 130601,
        "AInfo": {
            "name": "166-阿白",
            "zhanli": 0,
            "hero": [
                36,
                9,
                10,
                2
            ]
        },
        "BInfo": {
            "name": "190-神秘人物",
            "zhanli": 0,
            "hero": [
                6,
                13,
                20,
                22
            ]
        },
        "shengfuList": [
            2,
            1,
            2,
            2,
            1,
            1,
            1,
            1
        ]
    },
    {
        "id": 658,
        "no": 130602,
        "AInfo": {
            "name": "165-龟龟强啊",
            "zhanli": 0,
            "hero": [
                9,
                36,
                34,
                2
            ]
        },
        "BInfo": {
            "name": "167-QQ",
            "zhanli": 0,
            "hero": [
                11,
                17,
                38,
                4
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 659,
        "no": 130603,
        "AInfo": {
            "name": "184-吾魂因土",
            "zhanli": 0,
            "hero": [
                38,
                29,
                36,
                34
            ]
        },
        "BInfo": {
            "name": "177-轩",
            "zhanli": 0,
            "hero": [
                34,
                9,
                2,
                22
            ]
        },
        "shengfuList": [
            3,
            3,
            3,
            3,
            3
        ]
    },
    {
        "id": 660,
        "no": 130604,
        "AInfo": {
            "name": "166-顾圆",
            "zhanli": 0,
            "hero": [
                6,
                13,
                39,
                22
            ]
        },
        "BInfo": {
            "name": "167-无与伦比的白",
            "zhanli": 0,
            "hero": [
                36,
                9,
                29,
                34
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 661,
        "no": 130605,
        "AInfo": {
            "name": "166-阿白",
            "zhanli": 0,
            "hero": [
                36,
                9,
                10,
                2
            ]
        },
        "BInfo": {
            "name": "167-QQ",
            "zhanli": 0,
            "hero": [
                11,
                17,
                38,
                4
            ]
        },
        "shengfuList": [
            4,
            4,
            4,
            4,
            4
        ]
    },
    {
        "id": 662,
        "no": 130606,
        "AInfo": {
            "name": "184-吾魂因土",
            "zhanli": 0,
            "hero": [
                38,
                29,
                36,
                34
            ]
        },
        "BInfo": {
            "name": "167-无与伦比的白",
            "zhanli": 0,
            "hero": [
                36,
                9,
                29,
                34
            ]
        },
        "shengfuList": [
            4,
            4,
            4,
            4,
            4
        ]
    },
    {
        "id": 663,
        "no": 130607,
        "AInfo": {
            "name": "166-阿白",
            "zhanli": 0,
            "hero": [
                36,
                9,
                10,
                2
            ]
        },
        "BInfo": {
            "name": "184-吾魂因土",
            "zhanli": 0,
            "hero": [
                38,
                29,
                36,
                34
            ]
        },
        "shengfuList": [
            3,
            3,
            3,
            3,
            3
        ]
    },
    {
        "id": 664,
        "no": 130608,
        "AInfo": {
            "name": "167-QQ",
            "zhanli": 0,
            "hero": [
                11,
                17,
                38,
                4
            ]
        },
        "BInfo": {
            "name": "167-无与伦比的白",
            "zhanli": 0,
            "hero": [
                36,
                9,
                29,
                34
            ]
        },
        "shengfuList": [
            4,
            4,
            4,
            4,
            4
        ]
    },
    {
        "id": 665,
        "no": 130701,
        "AInfo": {
            "name": "203-开摆",
            "zhanli": 0,
            "hero": [
                39,
                22,
                2,
                30
            ]
        },
        "BInfo": {
            "name": "201-断罪之燚",
            "zhanli": 0,
            "hero": [
                22,
                2,
                30,
                39
            ]
        },
        "shengfuList": [
            4,
            1,
            1,
            2,
            4,
            2,
            2
        ]
    },
    {
        "id": 666,
        "no": 130702,
        "AInfo": {
            "name": "194-Dang",
            "zhanli": 0,
            "hero": [
                6,
                15,
                13,
                22
            ]
        },
        "BInfo": {
            "name": "206-电量不足",
            "zhanli": 0,
            "hero": [
                5,
                3,
                11,
                41
            ]
        },
        "shengfuList": [
            1,
            4,
            1,
            4,
            1,
            4,
            1,
            4,
            2
        ]
    },
    {
        "id": 667,
        "no": 130703,
        "AInfo": {
            "name": "193-泡泡跑得快",
            "zhanli": 0,
            "hero": [
                16,
                11,
                17,
                3
            ]
        },
        "BInfo": {
            "name": "208-杀破猪",
            "zhanli": 0,
            "hero": [
                30,
                2,
                22,
                37
            ]
        },
        "shengfuList": [
            4,
            2,
            2,
            1,
            4,
            2
        ]
    },
    {
        "id": 668,
        "no": 130704,
        "AInfo": {
            "name": "200-黑曜",
            "zhanli": 0,
            "hero": [
                32,
                37,
                22,
                6
            ]
        },
        "BInfo": {
            "name": "202-Cai",
            "zhanli": 0,
            "hero": [
                12,
                20,
                21,
                13
            ]
        },
        "shengfuList": [
            1,
            2,
            1,
            1,
            1,
            1
        ]
    },
    {
        "id": 669,
        "no": 130705,
        "AInfo": {
            "name": "201-断罪之燚",
            "zhanli": 0,
            "hero": [
                22,
                2,
                30,
                39
            ]
        },
        "BInfo": {
            "name": "206-电量不足",
            "zhanli": 0,
            "hero": [
                5,
                3,
                11,
                41
            ]
        },
        "shengfuList": [
            4,
            4,
            4,
            4,
            4
        ]
    },
    {
        "id": 670,
        "no": 130706,
        "AInfo": {
            "name": "208-杀破猪",
            "zhanli": 0,
            "hero": [
                30,
                2,
                22,
                37
            ]
        },
        "BInfo": {
            "name": "200-黑曜",
            "zhanli": 0,
            "hero": [
                32,
                37,
                22,
                6
            ]
        },
        "shengfuList": [
            1,
            1,
            1,
            1,
            1
        ]
    },
    {
        "id": 671,
        "no": 130707,
        "AInfo": {
            "name": "201-断罪之燚",
            "zhanli": 0,
            "hero": [
                22,
                2,
                30,
                39
            ]
        },
        "BInfo": {
            "name": "200-黑曜",
            "zhanli": 0,
            "hero": [
                32,
                37,
                22,
                6
            ]
        },
        "shengfuList": [
            2,
            2,
            1,
            1,
            1,
            2,
            2,
            2
        ]
    },
    {
        "id": 672,
        "no": 130708,
        "AInfo": {
            "name": "206-电量不足",
            "zhanli": 0,
            "hero": [
                5,
                3,
                11,
                41
            ]
        },
        "BInfo": {
            "name": "208-杀破猪",
            "zhanli": 0,
            "hero": [
                30,
                2,
                22,
                37
            ]
        },
        "shengfuList": [
            1,
            1,
            2,
            2,
            2,
            4,
            4
        ]
    },
    {
        "id": 673,
        "no": 130801,
        "AInfo": {
            "name": "232-三火",
            "zhanli": 0,
            "hero": [
                22,
                2,
                30,
                37
            ]
        },
        "BInfo": {
            "name": "256-遥遥领先",
            "zhanli": 0,
            "hero": [
                3,
                34,
                40,
                22
            ]
        },
        "shengfuList": [
            3,
            2,
            2,
            3,
            3,
            2,
            1,
            3
        ]
    },
    {
        "id": 674,
        "no": 130802,
        "AInfo": {
            "name": "242-Prul",
            "zhanli": 0,
            "hero": [
                4,
                35,
                33,
                7
            ]
        },
        "BInfo": {
            "name": "235-飔飈飧",
            "zhanli": 0,
            "hero": [
                34,
                3,
                17,
                40
            ]
        },
        "shengfuList": [
            2,
            2,
            1,
            2,
            1,
            1,
            1,
            1
        ]
    },
    {
        "id": 675,
        "no": 130803,
        "AInfo": {
            "name": "248-混酱猪肠粉",
            "zhanli": 0,
            "hero": [
                6,
                9,
                36,
                2
            ]
        },
        "BInfo": {
            "name": "234-律师",
            "zhanli": 0,
            "hero": [
                5,
                41,
                4,
                11
            ]
        },
        "shengfuList": [
            4,
            4,
            4,
            4,
            4
        ]
    },
    {
        "id": 676,
        "no": 130804,
        "AInfo": {
            "name": "238-夜风",
            "zhanli": 0,
            "hero": [
                37,
                2,
                3,
                22
            ]
        },
        "BInfo": {
            "name": "256-致郁画",
            "zhanli": 0,
            "hero": [
                3,
                34,
                36,
                25
            ]
        },
        "shengfuList": [
            3,
            3,
            3,
            3,
            3
        ]
    },
    {
        "id": 677,
        "no": 130805,
        "AInfo": {
            "name": "232-三火",
            "zhanli": 0,
            "hero": [
                22,
                2,
                30,
                37
            ]
        },
        "BInfo": {
            "name": "242-Prul",
            "zhanli": 0,
            "hero": [
                4,
                35,
                33,
                7
            ]
        },
        "shengfuList": [
            3,
            3,
            3,
            3,
            3
        ]
    },
    {
        "id": 678,
        "no": 130806,
        "AInfo": {
            "name": "234-律师",
            "zhanli": 0,
            "hero": [
                5,
                41,
                4,
                11
            ]
        },
        "BInfo": {
            "name": "238-夜风",
            "zhanli": 0,
            "hero": [
                37,
                2,
                3,
                22
            ]
        },
        "shengfuList": [
            3,
            3,
            3,
            3,
            3
        ]
    },
    {
        "id": 679,
        "no": 130807,
        "AInfo": {
            "name": "242-Prul",
            "zhanli": 0,
            "hero": [
                4,
                35,
                33,
                7
            ]
        },
        "BInfo": {
            "name": "238-夜风",
            "zhanli": 0,
            "hero": [
                37,
                2,
                3,
                22
            ]
        },
        "shengfuList": [
            4,
            4,
            4,
            4,
            4
        ]
    },
    {
        "id": 680,
        "no": 130808,
        "AInfo": {
            "name": "232-三火",
            "zhanli": 0,
            "hero": [
                22,
                2,
                30,
                37
            ]
        },
        "BInfo": {
            "name": "234-律师",
            "zhanli": 0,
            "hero": [
                5,
                41,
                4,
                11
            ]
        },
        "shengfuList": [
            4,
            4,
            4,
            4,
            4
        ]
    },
    {
        "id": 681,
        "no": 130901,
        "AInfo": {
            "name": "262-陈炜鹏",
            "zhanli": 0,
            "hero": [
                3,
                34,
                29,
                36
            ]
        },
        "BInfo": {
            "name": "281-惊蛰",
            "zhanli": 0,
            "hero": [
                1,
                5,
                41,
                4
            ]
        },
        "shengfuList": [
            3,
            3,
            3,
            3,
            3
        ]
    },
    {
        "id": 682,
        "no": 130902,
        "AInfo": {
            "name": "266-柴腾凯",
            "zhanli": 0,
            "hero": [
                6,
                2,
                22,
                37
            ]
        },
        "BInfo": {
            "name": "265-勤",
            "zhanli": 0,
            "hero": [
                22,
                2,
                37,
                30
            ]
        },
        "shengfuList": [
            2,
            2,
            2,
            3,
            2,
            1,
            1,
            1,
            2
        ]
    },
    {
        "id": 683,
        "no": 130903,
        "AInfo": {
            "name": "264-石头",
            "zhanli": 0,
            "hero": [
                22,
                2,
                37,
                30
            ]
        },
        "BInfo": {
            "name": "265-凤凰涅槃",
            "zhanli": 0,
            "hero": [
                21,
                7,
                19,
                1
            ]
        },
        "shengfuList": [
            4,
            4,
            4,
            4,
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 684,
        "no": 130904,
        "AInfo": {
            "name": "286-*非",
            "zhanli": 0,
            "hero": [
                2,
                22,
                9,
                39
            ]
        },
        "BInfo": {
            "name": "281-太阳出来了",
            "zhanli": 0,
            "hero": [
                1,
                41,
                5,
                3
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 685,
        "no": 130905,
        "AInfo": {
            "name": "262-陈炜鹏",
            "zhanli": 0,
            "hero": [
                3,
                34,
                29,
                36
            ]
        },
        "BInfo": {
            "name": "265-勤",
            "zhanli": 0,
            "hero": [
                22,
                2,
                37,
                30
            ]
        },
        "shengfuList": [
            1,
            2,
            3,
            3,
            2,
            1,
            3
        ]
    },
    {
        "id": 686,
        "no": 130906,
        "AInfo": {
            "name": "264-石头",
            "zhanli": 0,
            "hero": [
                22,
                2,
                37,
                30
            ]
        },
        "BInfo": {
            "name": "281-太阳出来了",
            "zhanli": 0,
            "hero": [
                1,
                41,
                5,
                3
            ]
        },
        "shengfuList": [
            4,
            4,
            4,
            4,
            4
        ]
    },
    {
        "id": 687,
        "no": 130907,
        "AInfo": {
            "name": "265-勤",
            "zhanli": 0,
            "hero": [
                22,
                2,
                37,
                30
            ]
        },
        "BInfo": {
            "name": "264-石头",
            "zhanli": 0,
            "hero": [
                22,
                2,
                37,
                30
            ]
        },
        "shengfuList": [
            2,
            1,
            1,
            2,
            1,
            1,
            1
        ]
    },
    {
        "id": 688,
        "no": 130908,
        "AInfo": {
            "name": "262-陈炜鹏",
            "zhanli": 0,
            "hero": [
                3,
                34,
                29,
                36
            ]
        },
        "BInfo": {
            "name": "281-太阳出来了",
            "zhanli": 0,
            "hero": [
                1,
                41,
                5,
                3
            ]
        },
        "shengfuList": [
            1,
            1,
            2,
            1,
            1,
            1
        ]
    },
    {
        "id": 689,
        "no": 131001,
        "AInfo": {
            "name": "292-舒适圈",
            "zhanli": 0,
            "hero": [
                4,
                33,
                7,
                35
            ]
        },
        "BInfo": {
            "name": "298-Contin",
            "zhanli": 0,
            "hero": [
                29,
                38,
                4,
                11
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 690,
        "no": 131002,
        "AInfo": {
            "name": "319-十九",
            "zhanli": 0,
            "hero": [
                11,
                5,
                4,
                41
            ]
        },
        "BInfo": {
            "name": "303-徐yang",
            "zhanli": 0,
            "hero": [
                3,
                34,
                40,
                25
            ]
        },
        "shengfuList": [
            2,
            3,
            1,
            3,
            1,
            3
        ]
    },
    {
        "id": 691,
        "no": 131003,
        "AInfo": {
            "name": "311-大黑鱼",
            "zhanli": 0,
            "hero": [
                22,
                37,
                30,
                2
            ]
        },
        "BInfo": {
            "name": "298-守誓",
            "zhanli": 0,
            "hero": [
                6,
                13,
                22,
                39
            ]
        },
        "shengfuList": [
            2,
            4,
            2,
            1,
            1,
            4,
            2
        ]
    },
    {
        "id": 692,
        "no": 131004,
        "AInfo": {
            "name": "296-听故事的人",
            "zhanli": 0,
            "hero": [
                22,
                3,
                34,
                32
            ]
        },
        "BInfo": {
            "name": "318-19舔马腚",
            "zhanli": 0,
            "hero": [
                6,
                5,
                13,
                4
            ]
        },
        "shengfuList": [
            2,
            1,
            1,
            1,
            1,
            1
        ]
    },
    {
        "id": 693,
        "no": 131005,
        "AInfo": {
            "name": "292-舒适圈",
            "zhanli": 0,
            "hero": [
                4,
                33,
                7,
                35
            ]
        },
        "BInfo": {
            "name": "319-十九",
            "zhanli": 0,
            "hero": [
                11,
                5,
                4,
                41
            ]
        },
        "shengfuList": [
            3,
            3,
            3,
            3,
            3
        ]
    },
    {
        "id": 694,
        "no": 131006,
        "AInfo": {
            "name": "298-守誓",
            "zhanli": 0,
            "hero": [
                6,
                13,
                22,
                39
            ]
        },
        "BInfo": {
            "name": "296-听故事的人",
            "zhanli": 0,
            "hero": [
                22,
                3,
                34,
                32
            ]
        },
        "shengfuList": [
            3,
            2,
            1,
            2,
            3,
            1,
            1
        ]
    },
    {
        "id": 695,
        "no": 131007,
        "AInfo": {
            "name": "319-十九",
            "zhanli": 0,
            "hero": [
                11,
                5,
                4,
                41
            ]
        },
        "BInfo": {
            "name": "296-听故事的人",
            "zhanli": 0,
            "hero": [
                22,
                3,
                34,
                32
            ]
        },
        "shengfuList": [
            2,
            1,
            2,
            2,
            1,
            2,
            2
        ]
    },
    {
        "id": 696,
        "no": 131008,
        "AInfo": {
            "name": "292-舒适圈",
            "zhanli": 0,
            "hero": [
                4,
                33,
                7,
                35
            ]
        },
        "BInfo": {
            "name": "298-守誓",
            "zhanli": 0,
            "hero": [
                6,
                13,
                22,
                39
            ]
        },
        "shengfuList": [
            2,
            2,
            2,
            1,
            2,
            2
        ]
    },
    {
        "id": 697,
        "no": 131101,
        "AInfo": {
            "name": "340-暗影",
            "zhanli": 0,
            "hero": [
                2,
                22,
                30,
                37
            ]
        },
        "BInfo": {
            "name": "333-Tong",
            "zhanli": 0,
            "hero": [
                2,
                22,
                30,
                39
            ]
        },
        "shengfuList": [
            1,
            1,
            2,
            2,
            2,
            2,
            2
        ]
    },
    {
        "id": 698,
        "no": 131102,
        "AInfo": {
            "name": "337-入眼",
            "zhanli": 0,
            "hero": [
                5,
                4,
                11,
                41
            ]
        },
        "BInfo": {
            "name": "333-摸鱼",
            "zhanli": 0,
            "hero": [
                13,
                6,
                22,
                5
            ]
        },
        "shengfuList": [
            3,
            3,
            3,
            3,
            3
        ]
    },
    {
        "id": 699,
        "no": 131103,
        "AInfo": {
            "name": "337-入眼",
            "zhanli": 0,
            "hero": [
                38,
                29,
                4,
                41
            ]
        },
        "BInfo": {
            "name": "330-小凯",
            "zhanli": 0,
            "hero": [
                3,
                40,
                29,
                34
            ]
        },
        "shengfuList": [
            2,
            3,
            2,
            4,
            1,
            3,
            1,
            4,
            2
        ]
    },
    {
        "id": 700,
        "no": 131104,
        "AInfo": {
            "name": "321-奇异果",
            "zhanli": 0,
            "hero": [
                2,
                22,
                39,
                37
            ]
        },
        "BInfo": {
            "name": "340-三四",
            "zhanli": 0,
            "hero": [
                1,
                13,
                41,
                5
            ]
        },
        "shengfuList": [
            1,
            4,
            4,
            4,
            2,
            4
        ]
    },
    {
        "id": 701,
        "no": 131105,
        "AInfo": {
            "name": "333-Tong",
            "zhanli": 0,
            "hero": [
                2,
                22,
                30,
                39
            ]
        },
        "BInfo": {
            "name": "337-入眼",
            "zhanli": 0,
            "hero": [
                5,
                4,
                11,
                41
            ]
        },
        "shengfuList": [
            1,
            1,
            4,
            4,
            2,
            2,
            4
        ]
    },
    {
        "id": 702,
        "no": 131106,
        "AInfo": {
            "name": "330-小凯",
            "zhanli": 0,
            "hero": [
                3,
                40,
                29,
                34
            ]
        },
        "BInfo": {
            "name": "340-三四",
            "zhanli": 0,
            "hero": [
                1,
                13,
                41,
                5
            ]
        },
        "shengfuList": [
            3,
            2,
            3,
            3,
            3,
            1
        ]
    },
    {
        "id": 703,
        "no": 131107,
        "AInfo": {
            "name": "333-Tong",
            "zhanli": 0,
            "hero": [
                2,
                22,
                30,
                39
            ]
        },
        "BInfo": {
            "name": "340-三四",
            "zhanli": 0,
            "hero": [
                1,
                13,
                41,
                5
            ]
        },
        "shengfuList": [
            3,
            2,
            1,
            2,
            3,
            1,
            1
        ]
    },
    {
        "id": 704,
        "no": 131108,
        "AInfo": {
            "name": "337-入眼",
            "zhanli": 0,
            "hero": [
                5,
                4,
                11,
                41
            ]
        },
        "BInfo": {
            "name": "330-小凯",
            "zhanli": 0,
            "hero": [
                3,
                40,
                29,
                34
            ]
        },
        "shengfuList": [
            2,
            3,
            1,
            1,
            1,
            3
        ]
    },
    {
        "id": 705,
        "no": 131201,
        "AInfo": {
            "name": "354-柴腾凯",
            "zhanli": 0,
            "hero": [
                5,
                1,
                41,
                11
            ]
        },
        "BInfo": {
            "name": "377-19",
            "zhanli": 0,
            "hero": [
                40,
                3,
                36,
                34
            ]
        },
        "shengfuList": [
            3,
            3,
            3,
            3,
            3
        ]
    },
    {
        "id": 706,
        "no": 131202,
        "AInfo": {
            "name": "369-云山",
            "zhanli": 0,
            "hero": [
                5,
                41,
                15,
                4
            ]
        },
        "BInfo": {
            "name": "354-无语到没话说",
            "zhanli": 0,
            "hero": [
                41,
                4,
                5,
                11
            ]
        },
        "shengfuList": [
            2,
            2,
            4,
            4,
            2
        ]
    },
    {
        "id": 707,
        "no": 131203,
        "AInfo": {
            "name": "354-洎信",
            "zhanli": 0,
            "hero": [
                6,
                37,
                32,
                22
            ]
        },
        "BInfo": {
            "name": "363-带给人们幸福",
            "zhanli": 0,
            "hero": [
                5,
                41,
                2,
                22
            ]
        },
        "shengfuList": [
            2,
            2,
            3,
            2,
            2,
            2
        ]
    },
    {
        "id": 708,
        "no": 131204,
        "AInfo": {
            "name": "354-Sky",
            "zhanli": 0,
            "hero": [
                5,
                41,
                1,
                11
            ]
        },
        "BInfo": {
            "name": "377-19",
            "zhanli": 0,
            "hero": [
                3,
                34,
                36,
                14
            ]
        },
        "shengfuList": [
            3,
            3,
            3,
            3,
            3
        ]
    },
    {
        "id": 709,
        "no": 131205,
        "AInfo": {
            "name": "354-柴腾凯",
            "zhanli": 0,
            "hero": [
                5,
                1,
                41,
                11
            ]
        },
        "BInfo": {
            "name": "354-无语到没话说",
            "zhanli": 0,
            "hero": [
                41,
                4,
                5,
                11
            ]
        },
        "shengfuList": [
            1,
            1,
            2,
            2,
            1,
            2,
            2,
            1,
            2
        ]
    },
    {
        "id": 710,
        "no": 131206,
        "AInfo": {
            "name": "363-带给人们幸福",
            "zhanli": 0,
            "hero": [
                5,
                41,
                2,
                22
            ]
        },
        "BInfo": {
            "name": "354-Sky",
            "zhanli": 0,
            "hero": [
                5,
                41,
                1,
                11
            ]
        },
        "shengfuList": [
            2,
            2,
            4,
            4,
            2
        ]
    },
    {
        "id": 711,
        "no": 131207,
        "AInfo": {
            "name": "354-柴腾凯",
            "zhanli": 0,
            "hero": [
                5,
                1,
                41,
                11
            ]
        },
        "BInfo": {
            "name": "363-带给人们幸福",
            "zhanli": 0,
            "hero": [
                5,
                41,
                2,
                22
            ]
        },
        "shengfuList": [
            2,
            2,
            3,
            3,
            1,
            2,
            3,
            3
        ]
    },
    {
        "id": 712,
        "no": 131208,
        "AInfo": {
            "name": "354-无语到没话说",
            "zhanli": 0,
            "hero": [
                41,
                4,
                5,
                11
            ]
        },
        "BInfo": {
            "name": "354-Sky",
            "zhanli": 0,
            "hero": [
                5,
                41,
                1,
                11
            ]
        },
        "shengfuList": [
            2,
            2,
            1,
            1,
            1,
            2,
            1,
            2,
            2
        ]
    },
    {
        "id": 713,
        "no": 131301,
        "AInfo": {
            "name": "385-巴斯光年",
            "zhanli": 0,
            "hero": [
                4,
                5,
                41,
                15
            ]
        },
        "BInfo": {
            "name": "393-一轮明月",
            "zhanli": 0,
            "hero": [
                4,
                34,
                17,
                3
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 714,
        "no": 131302,
        "AInfo": {
            "name": "395-豹米花",
            "zhanli": 0,
            "hero": [
                5,
                11,
                41,
                4
            ]
        },
        "BInfo": {
            "name": "397-救祓少女",
            "zhanli": 0,
            "hero": [
                4,
                11,
                28,
                35
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 715,
        "no": 131303,
        "AInfo": {
            "name": "400-西满亲蛋",
            "zhanli": 0,
            "hero": [
                14,
                31,
                18,
                33
            ]
        },
        "BInfo": {
            "name": "398-一只奶黄包",
            "zhanli": 0,
            "hero": [
                3,
                37,
                32,
                17
            ]
        },
        "shengfuList": [
            3,
            4,
            4,
            4,
            4,
            4
        ]
    },
    {
        "id": 716,
        "no": 131304,
        "AInfo": {
            "name": "401-明记海鲜餐厅",
            "zhanli": 0,
            "hero": [
                40,
                30,
                22,
                37
            ]
        },
        "BInfo": {
            "name": "413-猕魂桃",
            "zhanli": 0,
            "hero": [
                5,
                41,
                4,
                11
            ]
        },
        "shengfuList": [
            2,
            2,
            2,
            2,
            2
        ]
    },
    {
        "id": 717,
        "no": 131305,
        "AInfo": {
            "name": "393-一轮明月",
            "zhanli": 0,
            "hero": [
                4,
                34,
                17,
                3
            ]
        },
        "BInfo": {
            "name": "395-豹米花",
            "zhanli": 0,
            "hero": [
                5,
                11,
                41,
                4
            ]
        },
        "shengfuList": [
            3,
            3,
            3,
            3,
            3
        ]
    },
    {
        "id": 718,
        "no": 131306,
        "AInfo": {
            "name": "398-一只奶黄包",
            "zhanli": 0,
            "hero": [
                3,
                37,
                32,
                17
            ]
        },
        "BInfo": {
            "name": "413-猕魂桃",
            "zhanli": 0,
            "hero": [
                5,
                41,
                4,
                11
            ]
        },
        "shengfuList": [
            4,
            4,
            4,
            4,
            4
        ]
    },
    {
        "id": 719,
        "no": 131307,
        "AInfo": {
            "name": "395-豹米花",
            "zhanli": 0,
            "hero": [
                5,
                11,
                41,
                4
            ]
        },
        "BInfo": {
            "name": "398-一只奶黄包",
            "zhanli": 0,
            "hero": [
                3,
                37,
                32,
                17
            ]
        },
        "shengfuList": [
            3,
            3,
            3,
            3,
            3
        ]
    },
    {
        "id": 720,
        "no": 131308,
        "AInfo": {
            "name": "393-一轮明月",
            "zhanli": 0,
            "hero": [
                4,
                34,
                17,
                3
            ]
        },
        "BInfo": {
            "name": "413-猕魂桃",
            "zhanli": 0,
            "hero": [
                5,
                41,
                4,
                11
            ]
        },
        "shengfuList": [
            1,
            1,
            1,
            3,
            2,
            2,
            2,
            3
        ]
    },
    {
        "id": 721,
        "no": 131401,
        "AInfo": {
            "name": "417-建峰",
            "zhanli": 0,
            "hero": [
                3,
                34,
                25,
                36
            ]
        },
        "BInfo": {
            "name": "441-邱阳",
            "zhanli": 0,
            "hero": [
                41,
                5,
                4,
                11
            ]
        },
        "shengfuList": [
            2,
            2,
            2,
            2,
            1,
            1,
            2
        ]
    },
    {
        "id": 722,
        "no": 131402,
        "AInfo": {
            "name": "433-海与日落",
            "zhanli": 0,
            "hero": [
                6,
                22,
                2,
                30
            ]
        },
        "BInfo": {
            "name": "441-岁岁平安",
            "zhanli": 0,
            "hero": [
                22,
                42,
                2,
                9
            ]
        },
        "shengfuList": [
            4,
            2,
            1,
            1,
            4,
            1,
            1,
            1
        ]
    },
    {
        "id": 723,
        "no": 131403,
        "AInfo": {
            "name": "433-听风就是雨",
            "zhanli": 0,
            "hero": [
                15,
                41,
                5,
                1
            ]
        },
        "BInfo": {
            "name": "421-寒烟暮雨",
            "zhanli": 0,
            "hero": [
                40,
                3,
                34,
                36
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 724,
        "no": 131404,
        "AInfo": {
            "name": "436-苏幕",
            "zhanli": 0,
            "hero": [
                18,
                31,
                39,
                26
            ]
        },
        "BInfo": {
            "name": "439-林某某",
            "zhanli": 0,
            "hero": [
                4,
                5,
                41,
                11
            ]
        },
        "shengfuList": [
            3,
            4,
            4,
            1,
            3,
            4,
            4,
            2
        ]
    },
    {
        "id": 725,
        "no": 131405,
        "AInfo": {
            "name": "441-邱阳",
            "zhanli": 0,
            "hero": [
                41,
                5,
                4,
                11
            ]
        },
        "BInfo": {
            "name": "433-海与日落",
            "zhanli": 0,
            "hero": [
                6,
                22,
                2,
                30
            ]
        },
        "shengfuList": [
            3,
            3,
            3,
            3,
            3
        ]
    },
    {
        "id": 726,
        "no": 131406,
        "AInfo": {
            "name": "433-听风就是雨",
            "zhanli": 0,
            "hero": [
                15,
                41,
                5,
                1
            ]
        },
        "BInfo": {
            "name": "439-林某某",
            "zhanli": 0,
            "hero": [
                4,
                5,
                41,
                11
            ]
        },
        "shengfuList": [
            2,
            2,
            2,
            1,
            1,
            2,
            1,
            2
        ]
    },
    {
        "id": 727,
        "no": 131407,
        "AInfo": {
            "name": "433-海与日落",
            "zhanli": 0,
            "hero": [
                6,
                22,
                2,
                30
            ]
        },
        "BInfo": {
            "name": "433-听风就是雨",
            "zhanli": 0,
            "hero": [
                15,
                41,
                5,
                1
            ]
        },
        "shengfuList": [
            4,
            4,
            4,
            4,
            4
        ]
    },
    {
        "id": 728,
        "no": 131408,
        "AInfo": {
            "name": "441-邱阳",
            "zhanli": 0,
            "hero": [
                41,
                5,
                4,
                11
            ]
        },
        "BInfo": {
            "name": "439-林某某",
            "zhanli": 0,
            "hero": [
                4,
                5,
                41,
                11
            ]
        },
        "shengfuList": [
            3,
            2,
            2,
            2,
            3,
            2,
            2
        ]
    },
    {
        "id": 729,
        "no": 131501,
        "AInfo": {
            "name": "449-974577",
            "zhanli": 0,
            "hero": [
                9,
                29,
                36,
                34
            ]
        },
        "BInfo": {
            "name": "475-随便",
            "zhanli": 0,
            "hero": [
                33,
                4,
                35,
                7
            ]
        },
        "shengfuList": [
            3,
            1,
            1,
            2,
            3,
            2,
            2,
            1
        ]
    },
    {
        "id": 730,
        "no": 131502,
        "AInfo": {
            "name": "468-9527",
            "zhanli": 0,
            "hero": [
                4,
                38,
                5,
                41
            ]
        },
        "BInfo": {
            "name": "458-依旧非人类",
            "zhanli": 0,
            "hero": [
                5,
                11,
                41,
                4
            ]
        },
        "shengfuList": [
            1,
            3,
            3,
            3,
            2,
            3
        ]
    },
    {
        "id": 731,
        "no": 131503,
        "AInfo": {
            "name": "467-小助手",
            "zhanli": 0,
            "hero": [
                30,
                40,
                36,
                34
            ]
        },
        "BInfo": {
            "name": "458-换个发牌员吧",
            "zhanli": 0,
            "hero": [
                34,
                33,
                3,
                17
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 732,
        "no": 131504,
        "AInfo": {
            "name": "467-寂风",
            "zhanli": 0,
            "hero": [
                4,
                5,
                41,
                38
            ]
        },
        "BInfo": {
            "name": "450-半夜遛恐龙",
            "zhanli": 0,
            "hero": [
                4,
                35,
                33,
                31
            ]
        },
        "shengfuList": [
            2,
            3,
            3,
            3,
            2,
            3,
            3
        ]
    },
    {
        "id": 733,
        "no": 131505,
        "AInfo": {
            "name": "449-974577",
            "zhanli": 0,
            "hero": [
                9,
                29,
                36,
                34
            ]
        },
        "BInfo": {
            "name": "468-9527",
            "zhanli": 0,
            "hero": [
                4,
                38,
                5,
                41
            ]
        },
        "shengfuList": [
            2,
            1,
            4,
            4,
            2,
            2
        ]
    },
    {
        "id": 734,
        "no": 131506,
        "AInfo": {
            "name": "458-换个发牌员吧",
            "zhanli": 0,
            "hero": [
                34,
                33,
                3,
                17
            ]
        },
        "BInfo": {
            "name": "467-寂风",
            "zhanli": 0,
            "hero": [
                4,
                5,
                41,
                38
            ]
        },
        "shengfuList": [
            3,
            3,
            3,
            3,
            3
        ]
    },
    {
        "id": 735,
        "no": 131507,
        "AInfo": {
            "name": "449-974577",
            "zhanli": 0,
            "hero": [
                9,
                29,
                36,
                34
            ]
        },
        "BInfo": {
            "name": "467-寂风",
            "zhanli": 0,
            "hero": [
                4,
                5,
                41,
                38
            ]
        },
        "shengfuList": [
            3,
            1,
            1,
            1,
            3
        ]
    },
    {
        "id": 736,
        "no": 131508,
        "AInfo": {
            "name": "458-换个发牌员吧",
            "zhanli": 0,
            "hero": [
                34,
                33,
                3,
                17
            ]
        },
        "BInfo": {
            "name": "458-换个发牌员吧",
            "zhanli": 0,
            "hero": [
                34,
                33,
                3,
                17
            ]
        },
        "shengfuList": [
            2,
            1,
            1,
            3,
            2,
            2,
            2,
            3,
            1
        ]
    },
    {
        "id": 737,
        "no": 131601,
        "AInfo": {
            "name": "481-张三",
            "zhanli": 0,
            "hero": [
                13,
                6,
                22,
                39
            ]
        },
        "BInfo": {
            "name": "489-总被女人骗",
            "zhanli": 0,
            "hero": [
                5,
                41,
                1,
                13
            ]
        },
        "shengfuList": [
            4,
            4,
            4,
            4,
            4
        ]
    },
    {
        "id": 738,
        "no": 131602,
        "AInfo": {
            "name": "481-星辰",
            "zhanli": 0,
            "hero": [
                3,
                4,
                35,
                7
            ]
        },
        "BInfo": {
            "name": "481-月下独酌",
            "zhanli": 0,
            "hero": [
                18,
                37,
                26,
                39
            ]
        },
        "shengfuList": [
            2,
            3,
            1,
            3,
            2,
            3,
            2,
            3
        ]
    },
    {
        "id": 739,
        "no": 131603,
        "AInfo": {
            "name": "497-以父之名",
            "zhanli": 0,
            "hero": [
                4,
                5,
                41,
                11
            ]
        },
        "BInfo": {
            "name": "481-有事语音",
            "zhanli": 0,
            "hero": [
                4,
                41,
                35,
                11
            ]
        },
        "shengfuList": [
            4,
            4,
            4,
            4,
            4
        ]
    },
    {
        "id": 740,
        "no": 131604,
        "AInfo": {
            "name": "481-王某某",
            "zhanli": 0,
            "hero": [
                5,
                4,
                41,
                11
            ]
        },
        "BInfo": {
            "name": "505-无情",
            "zhanli": 0,
            "hero": [
                1,
                15,
                19,
                5
            ]
        },
        "shengfuList": [
            0,
            0,
            0,
            0,
            0
        ]
    },
    {
        "id": 741,
        "no": 131605,
        "AInfo": {
            "name": "489-总被女人骗",
            "zhanli": 0,
            "hero": [
                5,
                41,
                1,
                13
            ]
        },
        "BInfo": {
            "name": "481-星辰",
            "zhanli": 0,
            "hero": [
                3,
                4,
                35,
                7
            ]
        },
        "shengfuList": [
            1,
            2,
            1,
            1,
            1,
            2,
            1
        ]
    },
    {
        "id": 742,
        "no": 131606,
        "AInfo": {
            "name": "481-有事语音",
            "zhanli": 0,
            "hero": [
                4,
                41,
                35,
                11
            ]
        },
        "BInfo": {
            "name": "481-王某某",
            "zhanli": 0,
            "hero": [
                5,
                4,
                41,
                11
            ]
        },
        "shengfuList": [
            2,
            2,
            2,
            2,
            2
        ]
    },
    {
        "id": 743,
        "no": 131607,
        "AInfo": {
            "name": "481-星辰",
            "zhanli": 0,
            "hero": [
                3,
                4,
                35,
                7
            ]
        },
        "BInfo": {
            "name": "481-有事语音",
            "zhanli": 0,
            "hero": [
                4,
                41,
                35,
                11
            ]
        },
        "shengfuList": [
            4,
            3,
            1,
            1,
            4,
            3,
            2,
            2,
            4
        ]
    },
    {
        "id": 744,
        "no": 131608,
        "AInfo": {
            "name": "489-总被女人骗",
            "zhanli": 0,
            "hero": [
                5,
                41,
                1,
                13
            ]
        },
        "BInfo": {
            "name": "481-王某某",
            "zhanli": 0,
            "hero": [
                5,
                4,
                41,
                11
            ]
        },
        "shengfuList": [
            2,
            3,
            4,
            1,
            1,
            3,
            4,
            2,
            2
        ]
    },
    {
        "id": 745,
        "no": 140101,
        "AInfo": {
            "name": "49-ZCY",
            "zhanli": 138550000,
            "hero": [
                4,
                33,
                7,
                35
            ]
        },
        "BInfo": {
            "name": "64-=",
            "zhanli": 110830000,
            "hero": [
                38,
                8,
                29,
                40
            ]
        },
        "shengfuList": [
            1,
            1,
            2,
            1,
            1,
            1
        ]
    },
    {
        "id": 746,
        "no": 140102,
        "AInfo": {
            "name": "12-叶某人",
            "zhanli": 91440000,
            "hero": [
                4,
                33,
                38,
                35
            ]
        },
        "BInfo": {
            "name": "50-Mr",
            "zhanli": 113520000,
            "hero": [
                3,
                11,
                17,
                4
            ]
        },
        "shengfuList": [
            1,
            2,
            2,
            1,
            1,
            1,
            1
        ]
    },
    {
        "id": 747,
        "no": 140103,
        "AInfo": {
            "name": "31-杭州有人帮",
            "zhanli": 88210000,
            "hero": [
                3,
                34,
                36,
                12
            ]
        },
        "BInfo": {
            "name": "43-闹笑话的绅士",
            "zhanli": 141540000,
            "hero": [
                4,
                3,
                7,
                35
            ]
        },
        "shengfuList": [
            1,
            2,
            2,
            4,
            2,
            2
        ]
    },
    {
        "id": 748,
        "no": 140104,
        "AInfo": {
            "name": "27-热血战歌",
            "zhanli": 150340000,
            "hero": [
                3,
                36,
                14,
                34
            ]
        },
        "BInfo": {
            "name": "43-不如氪金",
            "zhanli": 121780000,
            "hero": [
                4,
                7,
                23,
                5
            ]
        },
        "shengfuList": [
            1,
            2,
            1,
            2,
            2,
            1,
            1,
            1
        ]
    },
    {
        "id": 749,
        "no": 140105,
        "AInfo": {
            "name": "49-ZCY",
            "zhanli": 138550000,
            "hero": [
                4,
                33,
                7,
                35
            ]
        },
        "BInfo": {
            "name": "12-叶某人",
            "zhanli": 91440000,
            "hero": [
                4,
                33,
                38,
                35
            ]
        },
        "shengfuList": [
            1,
            2,
            1,
            1,
            1,
            2,
            1
        ]
    },
    {
        "id": 750,
        "no": 140106,
        "AInfo": {
            "name": "43-闹笑话的绅士",
            "zhanli": 141540000,
            "hero": [
                4,
                3,
                7,
                35
            ]
        },
        "BInfo": {
            "name": "27-热血战歌",
            "zhanli": 150340000,
            "hero": [
                3,
                36,
                14,
                34
            ]
        },
        "shengfuList": [
            1,
            1,
            2,
            1,
            1,
            2,
            1
        ]
    },
    {
        "id": 751,
        "no": 140107,
        "AInfo": {
            "name": "12-叶某人",
            "zhanli": 91440000,
            "hero": [
                4,
                33,
                38,
                35
            ]
        },
        "BInfo": {
            "name": "27-热血战歌",
            "zhanli": 150340000,
            "hero": [
                3,
                36,
                14,
                34
            ]
        },
        "shengfuList": [
            2,
            2,
            1,
            1,
            2,
            2,
            2
        ]
    },
    {
        "id": 752,
        "no": 140108,
        "AInfo": {
            "name": "49-ZCY",
            "zhanli": 138550000,
            "hero": [
                4,
                33,
                7,
                35
            ]
        },
        "BInfo": {
            "name": "43-闹笑话的绅士",
            "zhanli": 141540000,
            "hero": [
                4,
                3,
                7,
                35
            ]
        },
        "shengfuList": [
            2,
            2,
            1,
            1,
            2,
            1,
            1,
            1
        ]
    },
    {
        "id": 753,
        "no": 140201,
        "AInfo": {
            "name": "69-伴宫星自",
            "zhanli": 214340000,
            "hero": [
                5,
                4,
                7,
                41
            ]
        },
        "BInfo": {
            "name": "77-啾啾",
            "zhanli": 81640000,
            "hero": [
                4,
                33,
                41,
                35
            ]
        },
        "shengfuList": [
            1,
            3,
            1,
            2,
            2,
            3,
            2,
            1
        ]
    },
    {
        "id": 754,
        "no": 140202,
        "AInfo": {
            "name": "75-Luo",
            "zhanli": 92290000,
            "hero": [
                13,
                30,
                6,
                22
            ]
        },
        "BInfo": {
            "name": "119-逆光",
            "zhanli": 108430000,
            "hero": [
                6,
                13,
                5,
                1
            ]
        },
        "shengfuList": [
            1,
            4,
            2,
            1,
            1,
            4,
            2,
            2
        ]
    },
    {
        "id": 755,
        "no": 140203,
        "AInfo": {
            "name": "69-卓一塑业",
            "zhanli": 158920000,
            "hero": [
                4,
                41,
                5,
                13
            ]
        },
        "BInfo": {
            "name": "74-章武觉昭",
            "zhanli": 64440000,
            "hero": [
                20,
                21,
                12,
                1
            ]
        },
        "shengfuList": [
            1,
            3,
            1,
            3,
            1
        ]
    },
    {
        "id": 756,
        "no": 140204,
        "AInfo": {
            "name": "117-不过须臾",
            "zhanli": 125530000,
            "hero": [
                3,
                20,
                36,
                12
            ]
        },
        "BInfo": {
            "name": "101-大土",
            "zhanli": 95560000,
            "hero": [
                3,
                34,
                16,
                17
            ]
        },
        "shengfuList": [
            1,
            2,
            1,
            3,
            1,
            1
        ]
    },
    {
        "id": 757,
        "no": 140205,
        "AInfo": {
            "name": "69-伴宫星自",
            "zhanli": 214340000,
            "hero": [
                5,
                4,
                7,
                41
            ]
        },
        "BInfo": {
            "name": "119-逆光",
            "zhanli": 108430000,
            "hero": [
                6,
                13,
                5,
                1
            ]
        },
        "shengfuList": [
            1,
            1,
            2,
            1,
            2,
            1,
            2,
            1
        ]
    },
    {
        "id": 758,
        "no": 140206,
        "AInfo": {
            "name": "69-卓一塑业",
            "zhanli": 158920000,
            "hero": [
                4,
                41,
                5,
                13
            ]
        },
        "BInfo": {
            "name": "117-不过须臾",
            "zhanli": 125530000,
            "hero": [
                3,
                20,
                36,
                12
            ]
        },
        "shengfuList": [
            2,
            2,
            1,
            2,
            1,
            2,
            1,
            2
        ]
    },
    {
        "id": 759,
        "no": 140207,
        "AInfo": {
            "name": "119-逆光",
            "zhanli": 108430000,
            "hero": [
                6,
                13,
                5,
                1
            ]
        },
        "BInfo": {
            "name": "69-卓一塑业",
            "zhanli": 158920000,
            "hero": [
                4,
                41,
                5,
                13
            ]
        },
        "shengfuList": [
            1,
            1,
            2,
            1,
            2,
            1,
            1
        ]
    },
    {
        "id": 760,
        "no": 140208,
        "AInfo": {
            "name": "69-伴宫星自",
            "zhanli": 214340000,
            "hero": [
                5,
                4,
                7,
                41
            ]
        },
        "BInfo": {
            "name": "117-不过须臾",
            "zhanli": 125530000,
            "hero": [
                3,
                20,
                36,
                12
            ]
        },
        "shengfuList": [
            1,
            1,
            1,
            1,
            2,
            1
        ]
    },
    {
        "id": 761,
        "no": 140301,
        "AInfo": {
            "name": "129-句号",
            "zhanli": 158490000,
            "hero": [
                3,
                6,
                13,
                1
            ]
        },
        "BInfo": {
            "name": "190-神秘人物",
            "zhanli": 98690000,
            "hero": [
                6,
                13,
                20,
                22
            ]
        },
        "shengfuList": [
            3,
            3,
            3,
            3,
            3
        ]
    },
    {
        "id": 762,
        "no": 140302,
        "AInfo": {
            "name": "144-九霄环佩",
            "zhanli": 211000000,
            "hero": [
                4,
                7,
                5,
                41
            ]
        },
        "BInfo": {
            "name": "157-#",
            "zhanli": 83130000,
            "hero": [
                5,
                41,
                1,
                13
            ]
        },
        "shengfuList": [
            2,
            1,
            1,
            3,
            1,
            1
        ]
    },
    {
        "id": 763,
        "no": 140303,
        "AInfo": {
            "name": "177-烟头烫外星人",
            "zhanli": 81090000,
            "hero": [
                11,
                5,
                41,
                28
            ]
        },
        "BInfo": {
            "name": "170-花开的季节",
            "zhanli": 166070000,
            "hero": [
                4,
                5,
                23,
                11
            ]
        },
        "shengfuList": [
            4,
            4,
            1,
            4,
            4,
            2
        ]
    },
    {
        "id": 764,
        "no": 140304,
        "AInfo": {
            "name": "159-Jason",
            "zhanli": 103960000,
            "hero": [
                5,
                4,
                41,
                1
            ]
        },
        "BInfo": {
            "name": "191-理解力",
            "zhanli": 94580000,
            "hero": [
                6,
                13,
                20,
                22
            ]
        },
        "shengfuList": [
            2,
            1,
            1,
            2,
            1,
            1,
            1
        ]
    },
    {
        "id": 765,
        "no": 140305,
        "AInfo": {
            "name": "129-句号",
            "zhanli": 158490000,
            "hero": [
                3,
                6,
                13,
                1
            ]
        },
        "BInfo": {
            "name": "144-九霄环佩",
            "zhanli": 211000000,
            "hero": [
                4,
                7,
                5,
                41
            ]
        },
        "shengfuList": [
            2,
            1,
            2,
            1,
            2,
            2,
            2
        ]
    },
    {
        "id": 766,
        "no": 140306,
        "AInfo": {
            "name": "170-花开的季节",
            "zhanli": 166070000,
            "hero": [
                4,
                5,
                23,
                11
            ]
        },
        "BInfo": {
            "name": "159-Jason",
            "zhanli": 103960000,
            "hero": [
                5,
                4,
                41,
                1
            ]
        },
        "shengfuList": [
            2,
            2,
            2,
            1,
            2,
            1,
            2
        ]
    },
    {
        "id": 767,
        "no": 140307,
        "AInfo": {
            "name": "129-句号",
            "zhanli": 158490000,
            "hero": [
                3,
                6,
                13,
                1
            ]
        },
        "BInfo": {
            "name": "170-花开的季节",
            "zhanli": 166070000,
            "hero": [
                4,
                5,
                23,
                11
            ]
        },
        "shengfuList": [
            2,
            2,
            1,
            1,
            2,
            2,
            2
        ]
    },
    {
        "id": 768,
        "no": 140308,
        "AInfo": {
            "name": "144-九霄环佩",
            "zhanli": 211000000,
            "hero": [
                4,
                7,
                5,
                41
            ]
        },
        "BInfo": {
            "name": "159-Jason",
            "zhanli": 103960000,
            "hero": [
                5,
                4,
                41,
                1
            ]
        },
        "shengfuList": [
            1,
            2,
            1,
            2,
            2,
            1,
            2,
            1,
            2
        ]
    },
    {
        "id": 769,
        "no": 140401,
        "AInfo": {
            "name": "200-镇魂CSI",
            "zhanli": 130060000,
            "hero": [
                7,
                3,
                4,
                29
            ]
        },
        "BInfo": {
            "name": "208-杀破猪",
            "zhanli": 125540000,
            "hero": [
                3,
                2,
                22,
                37
            ]
        },
        "shengfuList": [
            1,
            1,
            2,
            2,
            1,
            2,
            2,
            2
        ]
    },
    {
        "id": 770,
        "no": 140402,
        "AInfo": {
            "name": "206-电量不足",
            "zhanli": 135180000,
            "hero": [
                5,
                3,
                11,
                41
            ]
        },
        "BInfo": {
            "name": "194-On鸠",
            "zhanli": 73170000,
            "hero": [
                38,
                11,
                29,
                8
            ]
        },
        "shengfuList": [
            1,
            3,
            1,
            3,
            1
        ]
    },
    {
        "id": 771,
        "no": 140403,
        "AInfo": {
            "name": "242-Prul",
            "zhanli": 48400000,
            "hero": [
                4,
                35,
                33,
                7
            ]
        },
        "BInfo": {
            "name": "211-。",
            "zhanli": 35770000,
            "hero": [
                22,
                2,
                37,
                9
            ]
        },
        "shengfuList": [
            1,
            2,
            3,
            3,
            1,
            1
        ]
    },
    {
        "id": 772,
        "no": 140404,
        "AInfo": {
            "name": "200-黑曜",
            "zhanli": 82370000,
            "hero": [
                37,
                32,
                22,
                6
            ]
        },
        "BInfo": {
            "name": "194-Dang",
            "zhanli": 70850000,
            "hero": [
                6,
                15,
                13,
                1
            ]
        },
        "shengfuList": [
            2,
            1,
            2,
            2,
            2,
            2
        ]
    },
    {
        "id": 773,
        "no": 140405,
        "AInfo": {
            "name": "208-杀破猪",
            "zhanli": 125540000,
            "hero": [
                3,
                2,
                22,
                37
            ]
        },
        "BInfo": {
            "name": "206-电量不足",
            "zhanli": 135180000,
            "hero": [
                5,
                3,
                11,
                41
            ]
        },
        "shengfuList": [
            3,
            3,
            3,
            3,
            3
        ]
    },
    {
        "id": 774,
        "no": 140406,
        "AInfo": {
            "name": "242-Prul",
            "zhanli": 48400000,
            "hero": [
                4,
                35,
                33,
                7
            ]
        },
        "BInfo": {
            "name": "194-Dang",
            "zhanli": 70850000,
            "hero": [
                6,
                15,
                13,
                1
            ]
        },
        "shengfuList": [
            4,
            2,
            4,
            4,
            4,
            4
        ]
    },
    {
        "id": 775,
        "no": 140407,
        "AInfo": {
            "name": "206-电量不足",
            "zhanli": 135180000,
            "hero": [
                5,
                3,
                11,
                41
            ]
        },
        "BInfo": {
            "name": "242-Prul",
            "zhanli": 48400000,
            "hero": [
                4,
                35,
                33,
                7
            ]
        },
        "shengfuList": [
            3,
            3,
            3,
            3,
            4,
            3
        ]
    },
    {
        "id": 776,
        "no": 140408,
        "AInfo": {
            "name": "208-杀破猪",
            "zhanli": 125540000,
            "hero": [
                3,
                2,
                22,
                37
            ]
        },
        "BInfo": {
            "name": "194-Dang",
            "zhanli": 70850000,
            "hero": [
                6,
                15,
                13,
                1
            ]
        },
        "shengfuList": [
            2,
            1,
            1,
            1,
            1,
            2,
            2,
            1
        ]
    },
    {
        "id": 777,
        "no": 140501,
        "AInfo": {
            "name": "262-陈炜鹏",
            "zhanli": 134530000,
            "hero": [
                3,
                34,
                29,
                16
            ]
        },
        "BInfo": {
            "name": "318-糯米糍滋",
            "zhanli": 101090000,
            "hero": [
                6,
                13,
                5,
                4
            ]
        },
        "shengfuList": [
            1,
            1,
            1,
            2,
            1,
            1
        ]
    },
    {
        "id": 778,
        "no": 140502,
        "AInfo": {
            "name": "320-马甲",
            "zhanli": 84100000,
            "hero": [
                37,
                3,
                22,
                32
            ]
        },
        "BInfo": {
            "name": "281-惊蛰",
            "zhanli": 75290000,
            "hero": [
                1,
                5,
                41,
                4
            ]
        },
        "shengfuList": [
            1,
            4,
            2,
            3,
            2,
            4,
            2
        ]
    },
    {
        "id": 779,
        "no": 140503,
        "AInfo": {
            "name": "277-橘子来了",
            "zhanli": 51490000,
            "hero": [
                33,
                2,
                42,
                10
            ]
        },
        "BInfo": {
            "name": "298-守誓",
            "zhanli": 85410000,
            "hero": [
                6,
                13,
                22,
                39
            ]
        },
        "shengfuList": [
            4,
            4,
            4,
            4,
            4
        ]
    },
    {
        "id": 780,
        "no": 140504,
        "AInfo": {
            "name": "281-太阳出来去爬",
            "zhanli": 127090000,
            "hero": [
                3,
                41,
                5,
                20
            ]
        },
        "BInfo": {
            "name": "292-空白",
            "zhanli": 102210000,
            "hero": [
                4,
                33,
                35,
                7
            ]
        },
        "shengfuList": [
            1,
            1,
            2,
            1,
            1,
            2,
            1
        ]
    },
    {
        "id": 781,
        "no": 140505,
        "AInfo": {
            "name": "262-陈炜鹏",
            "zhanli": 134530000,
            "hero": [
                3,
                34,
                29,
                16
            ]
        },
        "BInfo": {
            "name": "281-惊蛰",
            "zhanli": 75290000,
            "hero": [
                1,
                5,
                41,
                4
            ]
        },
        "shengfuList": [
            3,
            3,
            3,
            3,
            3
        ]
    },
    {
        "id": 782,
        "no": 140506,
        "AInfo": {
            "name": "298-守誓",
            "zhanli": 85410000,
            "hero": [
                6,
                13,
                22,
                39
            ]
        },
        "BInfo": {
            "name": "281-太阳出来去爬",
            "zhanli": 127090000,
            "hero": [
                3,
                41,
                5,
                20
            ]
        },
        "shengfuList": [
            1,
            2,
            2,
            1,
            2,
            1,
            2,
            2
        ]
    },
    {
        "id": 783,
        "no": 140507,
        "AInfo": {
            "name": "281-惊蛰",
            "zhanli": 75290000,
            "hero": [
                1,
                5,
                41,
                4
            ]
        },
        "BInfo": {
            "name": "298-守誓",
            "zhanli": 85410000,
            "hero": [
                6,
                13,
                22,
                39
            ]
        },
        "shengfuList": [
            4,
            2,
            2,
            2,
            4
        ]
    },
    {
        "id": 784,
        "no": 140508,
        "AInfo": {
            "name": "262-陈炜鹏",
            "zhanli": 134530000,
            "hero": [
                3,
                34,
                29,
                16
            ]
        },
        "BInfo": {
            "name": "281-太阳出来去爬",
            "zhanli": 127090000,
            "hero": [
                3,
                41,
                5,
                20
            ]
        },
        "shengfuList": [
            1,
            2,
            1,
            2,
            1,
            1,
            1
        ]
    },
    {
        "id": 785,
        "no": 140601,
        "AInfo": {
            "name": "333-贪吃的饕餮",
            "zhanli": 53140000,
            "hero": [
                36,
                34,
                3,
                40
            ]
        },
        "BInfo": {
            "name": "354-Sky",
            "zhanli": 87600000,
            "hero": [
                5,
                41,
                20,
                1
            ]
        },
        "shengfuList": [
            4,
            4,
            4,
            4,
            4
        ]
    },
    {
        "id": 786,
        "no": 140602,
        "AInfo": {
            "name": "333-Tong",
            "zhanli": 64540000,
            "hero": [
                2,
                22,
                30,
                39
            ]
        },
        "BInfo": {
            "name": "369-云山",
            "zhanli": 66050000,
            "hero": [
                41,
                4,
                5,
                15
            ]
        },
        "shengfuList": [
            1,
            3,
            2,
            1,
            1,
            3
        ]
    },
    {
        "id": 787,
        "no": 140603,
        "AInfo": {
            "name": "337-Luo",
            "zhanli": 112470000,
            "hero": [
                4,
                5,
                41,
                11
            ]
        },
        "BInfo": {
            "name": "354-洎信",
            "zhanli": 89550000,
            "hero": [
                6,
                32,
                37,
                22
            ]
        },
        "shengfuList": [
            1,
            1,
            2,
            1,
            1,
            1
        ]
    },
    {
        "id": 788,
        "no": 140604,
        "AInfo": {
            "name": "337-小趴菜",
            "zhanli": 85840000,
            "hero": [
                38,
                29,
                4,
                41
            ]
        },
        "BInfo": {
            "name": "354-无语到没话说",
            "zhanli": 109730000,
            "hero": [
                5,
                41,
                4,
                11
            ]
        },
        "shengfuList": [
            1,
            2,
            2,
            2,
            1,
            1,
            2
        ]
    },
    {
        "id": 789,
        "no": 140605,
        "AInfo": {
            "name": "354-Sky",
            "zhanli": 87600000,
            "hero": [
                5,
                41,
                20,
                1
            ]
        },
        "BInfo": {
            "name": "333-Tong",
            "zhanli": 64540000,
            "hero": [
                2,
                22,
                30,
                39
            ]
        },
        "shengfuList": [
            1,
            2,
            1,
            1,
            1,
            2,
            2,
            1
        ]
    },
    {
        "id": 790,
        "no": 140606,
        "AInfo": {
            "name": "337-Luo",
            "zhanli": 112470000,
            "hero": [
                4,
                5,
                41,
                11
            ]
        },
        "BInfo": {
            "name": "354-无语到没话说",
            "zhanli": 109730000,
            "hero": [
                5,
                41,
                4,
                11
            ]
        },
        "shengfuList": [
            2,
            2,
            2,
            2,
            1,
            2
        ]
    },
    {
        "id": 791,
        "no": 140607,
        "AInfo": {
            "name": "333-Tong",
            "zhanli": 64540000,
            "hero": [
                2,
                22,
                30,
                39
            ]
        },
        "BInfo": {
            "name": "337-Luo",
            "zhanli": 112470000,
            "hero": [
                4,
                5,
                41,
                11
            ]
        },
        "shengfuList": [
            2,
            2,
            4,
            1,
            2,
            2
        ]
    },
    {
        "id": 792,
        "no": 140608,
        "AInfo": {
            "name": "354-Sky",
            "zhanli": 87600000,
            "hero": [
                5,
                41,
                20,
                1
            ]
        },
        "BInfo": {
            "name": "354-无语到没话说",
            "zhanli": 109730000,
            "hero": [
                5,
                41,
                4,
                11
            ]
        },
        "shengfuList": [
            1,
            1,
            2,
            2,
            2,
            1,
            1,
            2,
            1
        ]
    },
    {
        "id": 793,
        "no": 140701,
        "AInfo": {
            "name": "395-豹米花",
            "zhanli": 90900000,
            "hero": [
                5,
                11,
                41,
                4
            ]
        },
        "BInfo": {
            "name": "397-救祓少女",
            "zhanli": 116110000,
            "hero": [
                4,
                11,
                28,
                35
            ]
        },
        "shengfuList": [
            3,
            3,
            3,
            3,
            3
        ]
    },
    {
        "id": 794,
        "no": 140702,
        "AInfo": {
            "name": "393-一轮明月",
            "zhanli": 187600000,
            "hero": [
                3,
                34,
                17,
                4
            ]
        },
        "BInfo": {
            "name": "393-五五开",
            "zhanli": 52880000,
            "hero": [
                33,
                9,
                42,
                10
            ]
        },
        "shengfuList": [
            1,
            3,
            2,
            2,
            2,
            3,
            1,
            1
        ]
    },
    {
        "id": 795,
        "no": 140703,
        "AInfo": {
            "name": "385-WO笑笑",
            "zhanli": 111890000,
            "hero": [
                4,
                7,
                5,
                41
            ]
        },
        "BInfo": {
            "name": "401-单",
            "zhanli": 34890000,
            "hero": [
                22,
                2,
                30,
                39
            ]
        },
        "shengfuList": [
            3,
            3,
            3,
            3,
            3
        ]
    },
    {
        "id": 796,
        "no": 140704,
        "AInfo": {
            "name": "398-一只奶黄包",
            "zhanli": 154450000,
            "hero": [
                17,
                37,
                32,
                3
            ]
        },
        "BInfo": {
            "name": "433-听风就是雨",
            "zhanli": 64360000,
            "hero": [
                15,
                5,
                41,
                1
            ]
        },
        "shengfuList": [
            3,
            3,
            3,
            3,
            3
        ]
    },
    {
        "id": 797,
        "no": 140705,
        "AInfo": {
            "name": "395-豹米花",
            "zhanli": 90900000,
            "hero": [
                5,
                11,
                41,
                4
            ]
        },
        "BInfo": {
            "name": "393-一轮明月",
            "zhanli": 187600000,
            "hero": [
                3,
                34,
                17,
                4
            ]
        },
        "shengfuList": [
            1,
            4,
            2,
            4,
            1,
            4,
            2
        ]
    },
    {
        "id": 798,
        "no": 140706,
        "AInfo": {
            "name": "385-WO笑笑",
            "zhanli": 111890000,
            "hero": [
                4,
                7,
                5,
                41
            ]
        },
        "BInfo": {
            "name": "398-一只奶黄包",
            "zhanli": 154450000,
            "hero": [
                17,
                37,
                32,
                3
            ]
        },
        "shengfuList": [
            1,
            2,
            2,
            1,
            1,
            2,
            1,
            2,
            1
        ]
    },
    {
        "id": 799,
        "no": 140707,
        "AInfo": {
            "name": "395-豹米花",
            "zhanli": 90900000,
            "hero": [
                5,
                11,
                41,
                4
            ]
        },
        "BInfo": {
            "name": "398-一只奶黄包",
            "zhanli": 154450000,
            "hero": [
                17,
                37,
                32,
                3
            ]
        },
        "shengfuList": [
            3,
            3,
            3,
            3,
            3
        ]
    },
    {
        "id": 800,
        "no": 140708,
        "AInfo": {
            "name": "393-一轮明月",
            "zhanli": 187600000,
            "hero": [
                3,
                34,
                17,
                4
            ]
        },
        "BInfo": {
            "name": "385-WO笑笑",
            "zhanli": 111890000,
            "hero": [
                4,
                7,
                5,
                41
            ]
        },
        "shengfuList": [
            2,
            1,
            2,
            1,
            1,
            2,
            1,
            1
        ]
    },
    {
        "id": 801,
        "no": 140801,
        "AInfo": {
            "name": "467-寂风",
            "zhanli": 73400000,
            "hero": [
                5,
                41,
                15,
                4
            ]
        },
        "BInfo": {
            "name": "458-换个发牌员吧",
            "zhanli": 90730000,
            "hero": [
                34,
                16,
                17,
                3
            ]
        },
        "shengfuList": [
            2,
            2,
            4,
            1,
            1,
            2,
            4
        ]
    },
    {
        "id": 802,
        "no": 140802,
        "AInfo": {
            "name": "481-王某某",
            "zhanli": 63750000,
            "hero": [
                5,
                11,
                4,
                41
            ]
        },
        "BInfo": {
            "name": "449-974577",
            "zhanli": 59420000,
            "hero": [
                9,
                29,
                36,
                34
            ]
        },
        "shengfuList": [
            1,
            4,
            1,
            3,
            1,
            4,
            1
        ]
    },
    {
        "id": 803,
        "no": 140803,
        "AInfo": {
            "name": "468-9527",
            "zhanli": 113960000,
            "hero": [
                4,
                38,
                5,
                41
            ]
        },
        "BInfo": {
            "name": "489-米花町电线杆",
            "zhanli": 60350000,
            "hero": [
                13,
                41,
                1,
                5
            ]
        },
        "shengfuList": [
            3,
            3,
            3,
            3,
            3
        ]
    },
    {
        "id": 804,
        "no": 140804,
        "AInfo": {
            "name": "506-脉冲",
            "zhanli": 48280000,
            "hero": [
                4,
                35,
                11,
                8
            ]
        },
        "BInfo": {
            "name": "481-张三",
            "zhanli": 45910000,
            "hero": [
                6,
                39,
                22,
                13
            ]
        },
        "shengfuList": [
            2,
            2,
            1,
            4,
            1,
            1,
            1,
            4,
            1
        ]
    },
    {
        "id": 805,
        "no": 140805,
        "AInfo": {
            "name": "458-换个发牌员吧",
            "zhanli": 90730000,
            "hero": [
                34,
                16,
                17,
                3
            ]
        },
        "BInfo": {
            "name": "481-王某某",
            "zhanli": 63750000,
            "hero": [
                5,
                11,
                4,
                41
            ]
        },
        "shengfuList": [
            1,
            3,
            2,
            1,
            2,
            3,
            2,
            2,
            2
        ]
    },
    {
        "id": 806,
        "no": 140806,
        "AInfo": {
            "name": "468-9527",
            "zhanli": 113960000,
            "hero": [
                4,
                38,
                5,
                41
            ]
        },
        "BInfo": {
            "name": "506-脉冲",
            "zhanli": 48280000,
            "hero": [
                4,
                35,
                11,
                8
            ]
        },
        "shengfuList": [
            3,
            3,
            3,
            3,
            3
        ]
    },
    {
        "id": 807,
        "no": 140807,
        "AInfo": {
            "name": "458-换个发牌员吧",
            "zhanli": 90730000,
            "hero": [
                34,
                16,
                17,
                3
            ]
        },
        "BInfo": {
            "name": "506-脉冲",
            "zhanli": 48280000,
            "hero": [
                4,
                35,
                11,
                8
            ]
        },
        "shengfuList": [
            1,
            3,
            3,
            3,
            3
        ]
    },
    {
        "id": 808,
        "no": 140808,
        "AInfo": {
            "name": "481-王某某",
            "zhanli": 63750000,
            "hero": [
                5,
                11,
                4,
                41
            ]
        },
        "BInfo": {
            "name": "468-9527",
            "zhanli": 113960000,
            "hero": [
                4,
                38,
                5,
                41
            ]
        },
        "shengfuList": [
            1,
            2,
            2,
            2,
            1,
            2,
            2
        ]
    }
]
