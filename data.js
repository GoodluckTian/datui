const SITE_DATA = {
  "schemaVersion": 3,
  "reviewedAt": "2026-12-20T15:10:40+00:00",
  "lastAttemptAt": "2027-01-02T06:18:31+00:00",
  "lastSuccessfulFetchAt": "2027-01-02T06:18:31+00:00",
  "scopeNote": "报告样本、品牌累计投诉和本站采集快照分别展示。投诉量不代表订单投诉率；已完成、已回复均不等于已经退款。",
  "sources": [
    {
      "id": "dsb-2026-11",
      "name": "电诉宝 2026 年 11 月票务月报",
      "publisher": "网经社 / 电诉宝",
      "url": "https://imgs-b2b.100ec.cn/detail--6666765.html",
      "period": "2026 年 11 月",
      "scope": "在线票务有效投诉，含电影及演出",
      "publishedAt": "2026-12-11",
      "status": "verified",
      "verifiedAt": "2026-12-20T15:10:40+00:00"
    },
    {
      "id": "xfb-live",
      "name": "消费保公开品牌统计",
      "publisher": "消费保",
      "url": "https://www.xfb365.com/brands/list",
      "period": "源站累计；起始日期未披露",
      "scope": "各品牌全部投诉；并非仅演唱会退票",
      "publishedAt": null,
      "status": "verified",
      "verifiedAt": null,
      "type": "api"
    },
    {
      "id": "dsb-2026-q3",
      "name": "电诉宝 2026 年第三季度票务报告",
      "publisher": "网经社 / 电诉宝",
      "url": "https://www.100ec.cn/home/detail--6664805.html",
      "period": "2026 年第三季度",
      "scope": "在线票务有效投诉",
      "publishedAt": "2026-10-15",
      "status": "verified",
      "verifiedAt": "2026-12-20T15:10:40+00:00"
    },
    {
      "id": "heimao-2026-h1",
      "name": "黑猫 2026 年上半年娱乐票务报告",
      "publisher": "黑猫投诉",
      "url": "https://finance.sina.com.cn/heimao/2026-07-14/doc-inihuaae8520415.shtml",
      "period": "2026 年上半年",
      "scope": "娱乐票务，含线下演出及电影",
      "publishedAt": "2026-07-14",
      "status": "verified",
      "verifiedAt": "2026-12-20T15:10:40+00:00"
    }
  ],
  "reports": [
    {
      "id": "dsb-2026-11",
      "title": "2026 年 11 月在线票务投诉",
      "sourceId": "dsb-2026-11",
      "period": "2026-11-01 至 2026-11-30",
      "sampleSize": null,
      "note": "电诉宝受理的在线票务有效投诉，含消费者及商家投诉；原报告未披露样本总数，不外推全行业。",
      "metrics": [
        {
          "id": "refund",
          "label": "退款问题",
          "value": 50,
          "unit": "%"
        },
        {
          "id": "terms",
          "label": "规则条款争议",
          "value": 25,
          "unit": "%"
        },
        {
          "id": "issuing",
          "label": "出票不及时",
          "value": 12.5,
          "unit": "%"
        },
        {
          "id": "service",
          "label": "售后服务",
          "value": 12.5,
          "unit": "%"
        }
      ],
      "distribution": [
        {
          "name": "退款问题",
          "value": 50
        },
        {
          "name": "规则条款争议",
          "value": 25
        },
        {
          "name": "出票不及时",
          "value": 12.5
        },
        {
          "name": "售后服务",
          "value": 12.5
        }
      ],
      "ranking": [
        "票牛网",
        "猫眼电影",
        "大麦网"
      ]
    },
    {
      "id": "dsb-2026-q3",
      "title": "2026 年第三季度在线票务投诉",
      "sourceId": "dsb-2026-q3",
      "period": "2026-07-01 至 2026-09-30",
      "sampleSize": null,
      "note": "电诉宝季度样本，与月报分别展示；不直接比较不同期间的投诉总量。",
      "metrics": [
        {
          "id": "refund",
          "label": "退款问题",
          "value": 68.42,
          "unit": "%"
        },
        {
          "id": "terms",
          "label": "规则条款争议",
          "value": 13.16,
          "unit": "%"
        },
        {
          "id": "service",
          "label": "售后服务",
          "value": 5.26,
          "unit": "%"
        },
        {
          "id": "fee",
          "label": "高额退票费",
          "value": 2.63,
          "unit": "%"
        }
      ],
      "distribution": [
        {
          "name": "退款问题",
          "value": 68.42
        },
        {
          "name": "规则条款争议",
          "value": 13.16
        },
        {
          "name": "售后服务",
          "value": 5.26
        },
        {
          "name": "订单问题",
          "value": 5.26
        },
        {
          "name": "退换货难",
          "value": 5.26
        },
        {
          "name": "高额退票费",
          "value": 2.63
        }
      ],
      "ranking": [
        "猫眼电影",
        "大麦网",
        "票牛网",
        "淘票票"
      ]
    },
    {
      "id": "heimao-2026-h1",
      "title": "2026 年上半年娱乐票务投诉",
      "sourceId": "heimao-2026-h1",
      "period": "2026-01-01 至 2026-06-30",
      "sampleSize": null,
      "note": "黑猫娱乐票务统计，包含演出、电影及其他娱乐消费；问题标签可重叠，不能相加。",
      "metrics": [
        {
          "id": "total",
          "label": "娱乐票务投诉",
          "value": 23000,
          "unit": "件",
          "prefix": "超"
        },
        {
          "id": "refund",
          "label": "提及退款困难",
          "value": 78.95,
          "unit": "%"
        },
        {
          "id": "performance",
          "label": "线下演出票务占比",
          "value": 77.18,
          "unit": "%"
        },
        {
          "id": "service",
          "label": "提及售后问题",
          "value": 34.07,
          "unit": "%"
        }
      ],
      "distribution": [],
      "ranking": []
    }
  ],
  "defaultReportId": "dsb-2026-11",
  "platforms": [
    {
      "id": "damai",
      "name": "大麦网",
      "brandId": 18293,
      "complaints": 110979,
      "completedCount": 110188,
      "replyCount": 19,
      "sourceId": "xfb-live",
      "sourceUrl": "https://www.xfb365.com/brands/18293",
      "observedAt": "2027-01-02T06:18:31+00:00",
      "period": "源站累计，起始日期未披露",
      "status": "observed"
    },
    {
      "id": "maoyan",
      "name": "猫眼",
      "brandId": 18295,
      "complaints": 48438,
      "completedCount": 47709,
      "replyCount": 47183,
      "sourceId": "xfb-live",
      "sourceUrl": "https://www.xfb365.com/brands/18295",
      "observedAt": "2027-01-02T06:18:31+00:00",
      "period": "源站累计，起始日期未披露",
      "status": "observed"
    },
    {
      "id": "showstart",
      "name": "秀动",
      "brandId": 24990,
      "complaints": 5112,
      "completedCount": 5098,
      "replyCount": 235,
      "sourceId": "xfb-live",
      "sourceUrl": "https://www.xfb365.com/brands/24990",
      "observedAt": "2027-01-02T06:18:31+00:00",
      "period": "源站累计，起始日期未披露",
      "status": "observed"
    },
    {
      "id": "taopiaopiao",
      "name": "淘票票",
      "brandId": 18299,
      "complaints": 5272,
      "completedCount": 5236,
      "replyCount": 6,
      "sourceId": "xfb-live",
      "sourceUrl": "https://www.xfb365.com/brands/18299",
      "observedAt": "2027-01-02T06:18:31+00:00",
      "period": "源站累计，起始日期未披露",
      "status": "observed"
    },
    {
      "id": "motianlun",
      "name": "摩天轮票务",
      "brandId": 18319,
      "complaints": 3393,
      "completedCount": 3390,
      "replyCount": 2443,
      "sourceId": "xfb-live",
      "sourceUrl": "https://www.xfb365.com/brands/18319",
      "observedAt": "2027-01-02T06:18:31+00:00",
      "period": "源站累计，起始日期未披露",
      "status": "observed"
    },
    {
      "id": "fenwandao",
      "name": "纷玩岛",
      "brandId": 54467,
      "complaints": 3316,
      "completedCount": 3279,
      "replyCount": 0,
      "sourceId": "xfb-live",
      "sourceUrl": "https://www.xfb365.com/brands/54467",
      "observedAt": "2027-01-02T06:18:31+00:00",
      "period": "源站累计，起始日期未披露",
      "status": "observed"
    }
  ],
  "history": [
    {
      "date": "2026-12-20",
      "sourceId": "xfb-live",
      "status": "observed",
      "fetchedAt": "2026-12-20T21:37:48+00:00",
      "platforms": [
        {
          "id": "damai",
          "complaints": 110888,
          "observedAt": "2026-12-20T21:37:48+00:00"
        },
        {
          "id": "maoyan",
          "complaints": 48340,
          "observedAt": "2026-12-20T21:37:48+00:00"
        },
        {
          "id": "showstart",
          "complaints": 5107,
          "observedAt": "2026-12-20T21:37:48+00:00"
        },
        {
          "id": "taopiaopiao",
          "complaints": 5267,
          "observedAt": "2026-12-20T21:37:48+00:00"
        },
        {
          "id": "motianlun",
          "complaints": 3378,
          "observedAt": "2026-12-20T21:37:48+00:00"
        },
        {
          "id": "fenwandao",
          "complaints": 3314,
          "observedAt": "2026-12-20T21:37:48+00:00"
        }
      ]
    },
    {
      "date": "2026-12-21",
      "sourceId": "xfb-live",
      "status": "observed",
      "fetchedAt": "2026-12-21T15:24:36+00:00",
      "platforms": [
        {
          "id": "damai",
          "complaints": 110888,
          "observedAt": "2026-12-21T15:24:36+00:00"
        },
        {
          "id": "maoyan",
          "complaints": 48351,
          "observedAt": "2026-12-21T15:24:36+00:00"
        },
        {
          "id": "showstart",
          "complaints": 5107,
          "observedAt": "2026-12-21T15:24:36+00:00"
        },
        {
          "id": "taopiaopiao",
          "complaints": 5267,
          "observedAt": "2026-12-21T15:24:36+00:00"
        },
        {
          "id": "motianlun",
          "complaints": 3378,
          "observedAt": "2026-12-21T15:24:36+00:00"
        },
        {
          "id": "fenwandao",
          "complaints": 3315,
          "observedAt": "2026-12-21T15:24:36+00:00"
        }
      ]
    },
    {
      "date": "2026-12-22",
      "sourceId": "xfb-live",
      "status": "observed",
      "fetchedAt": "2026-12-22T23:07:56+00:00",
      "platforms": [
        {
          "id": "damai",
          "complaints": 110903,
          "observedAt": "2026-12-22T23:07:56+00:00"
        },
        {
          "id": "maoyan",
          "complaints": 48358,
          "observedAt": "2026-12-22T23:07:56+00:00"
        },
        {
          "id": "showstart",
          "complaints": 5107,
          "observedAt": "2026-12-22T23:07:56+00:00"
        },
        {
          "id": "taopiaopiao",
          "complaints": 5267,
          "observedAt": "2026-12-22T23:07:56+00:00"
        },
        {
          "id": "motianlun",
          "complaints": 3379,
          "observedAt": "2026-12-22T23:07:56+00:00"
        },
        {
          "id": "fenwandao",
          "complaints": 3315,
          "observedAt": "2026-12-22T23:07:56+00:00"
        }
      ]
    },
    {
      "date": "2026-12-23",
      "sourceId": "xfb-live",
      "status": "observed",
      "fetchedAt": "2026-12-23T22:57:18+00:00",
      "platforms": [
        {
          "id": "damai",
          "complaints": 110923,
          "observedAt": "2026-12-23T22:57:18+00:00"
        },
        {
          "id": "maoyan",
          "complaints": 48358,
          "observedAt": "2026-12-23T22:57:18+00:00"
        },
        {
          "id": "showstart",
          "complaints": 5107,
          "observedAt": "2026-12-23T22:57:18+00:00"
        },
        {
          "id": "taopiaopiao",
          "complaints": 5267,
          "observedAt": "2026-12-23T22:57:18+00:00"
        },
        {
          "id": "motianlun",
          "complaints": 3379,
          "observedAt": "2026-12-23T22:57:18+00:00"
        },
        {
          "id": "fenwandao",
          "complaints": 3315,
          "observedAt": "2026-12-23T22:57:18+00:00"
        }
      ]
    },
    {
      "date": "2026-12-24",
      "sourceId": "xfb-live",
      "status": "observed",
      "fetchedAt": "2026-12-24T22:56:32+00:00",
      "platforms": [
        {
          "id": "damai",
          "complaints": 110944,
          "observedAt": "2026-12-24T22:56:32+00:00"
        },
        {
          "id": "maoyan",
          "complaints": 48377,
          "observedAt": "2026-12-24T22:56:32+00:00"
        },
        {
          "id": "showstart",
          "complaints": 5109,
          "observedAt": "2026-12-24T22:56:32+00:00"
        },
        {
          "id": "taopiaopiao",
          "complaints": 5268,
          "observedAt": "2026-12-24T22:56:32+00:00"
        },
        {
          "id": "motianlun",
          "complaints": 3383,
          "observedAt": "2026-12-24T22:56:32+00:00"
        },
        {
          "id": "fenwandao",
          "complaints": 3315,
          "observedAt": "2026-12-24T22:56:32+00:00"
        }
      ]
    },
    {
      "date": "2026-12-25",
      "sourceId": "xfb-live",
      "status": "observed",
      "fetchedAt": "2026-12-25T22:56:30+00:00",
      "platforms": [
        {
          "id": "damai",
          "complaints": 110946,
          "observedAt": "2026-12-25T22:56:30+00:00"
        },
        {
          "id": "maoyan",
          "complaints": 48416,
          "observedAt": "2026-12-25T22:56:30+00:00"
        },
        {
          "id": "showstart",
          "complaints": 5109,
          "observedAt": "2026-12-25T22:56:30+00:00"
        },
        {
          "id": "taopiaopiao",
          "complaints": 5268,
          "observedAt": "2026-12-25T22:56:30+00:00"
        },
        {
          "id": "motianlun",
          "complaints": 3385,
          "observedAt": "2026-12-25T22:56:30+00:00"
        },
        {
          "id": "fenwandao",
          "complaints": 3315,
          "observedAt": "2026-12-25T22:56:30+00:00"
        }
      ]
    },
    {
      "date": "2026-12-26",
      "sourceId": "xfb-live",
      "status": "observed",
      "fetchedAt": "2026-12-26T21:51:22+00:00",
      "platforms": [
        {
          "id": "damai",
          "complaints": 110950,
          "observedAt": "2026-12-26T21:51:22+00:00"
        },
        {
          "id": "maoyan",
          "complaints": 48428,
          "observedAt": "2026-12-26T21:51:22+00:00"
        },
        {
          "id": "showstart",
          "complaints": 5109,
          "observedAt": "2026-12-26T21:51:22+00:00"
        },
        {
          "id": "taopiaopiao",
          "complaints": 5268,
          "observedAt": "2026-12-26T21:51:22+00:00"
        },
        {
          "id": "motianlun",
          "complaints": 3386,
          "observedAt": "2026-12-26T21:51:22+00:00"
        },
        {
          "id": "fenwandao",
          "complaints": 3315,
          "observedAt": "2026-12-26T21:51:22+00:00"
        }
      ]
    },
    {
      "date": "2026-12-27",
      "sourceId": "xfb-live",
      "status": "observed",
      "fetchedAt": "2026-12-27T22:17:45+00:00",
      "platforms": [
        {
          "id": "damai",
          "complaints": 110953,
          "observedAt": "2026-12-27T22:17:45+00:00"
        },
        {
          "id": "maoyan",
          "complaints": 48428,
          "observedAt": "2026-12-27T22:17:45+00:00"
        },
        {
          "id": "showstart",
          "complaints": 5109,
          "observedAt": "2026-12-27T22:17:45+00:00"
        },
        {
          "id": "taopiaopiao",
          "complaints": 5268,
          "observedAt": "2026-12-27T22:17:45+00:00"
        },
        {
          "id": "motianlun",
          "complaints": 3386,
          "observedAt": "2026-12-27T22:17:45+00:00"
        },
        {
          "id": "fenwandao",
          "complaints": 3315,
          "observedAt": "2026-12-27T22:17:45+00:00"
        }
      ]
    },
    {
      "date": "2026-12-28",
      "sourceId": "xfb-live",
      "status": "observed",
      "fetchedAt": "2026-12-28T22:29:02+00:00",
      "platforms": [
        {
          "id": "damai",
          "complaints": 110957,
          "observedAt": "2026-12-28T22:29:02+00:00"
        },
        {
          "id": "maoyan",
          "complaints": 48430,
          "observedAt": "2026-12-28T22:29:02+00:00"
        },
        {
          "id": "showstart",
          "complaints": 5109,
          "observedAt": "2026-12-28T22:29:02+00:00"
        },
        {
          "id": "taopiaopiao",
          "complaints": 5268,
          "observedAt": "2026-12-28T22:29:02+00:00"
        },
        {
          "id": "motianlun",
          "complaints": 3386,
          "observedAt": "2026-12-28T22:29:02+00:00"
        },
        {
          "id": "fenwandao",
          "complaints": 3315,
          "observedAt": "2026-12-28T22:29:02+00:00"
        }
      ]
    },
    {
      "date": "2026-12-29",
      "sourceId": "xfb-live",
      "status": "observed",
      "fetchedAt": "2026-12-29T19:58:28+00:00",
      "platforms": [
        {
          "id": "damai",
          "complaints": 110962,
          "observedAt": "2026-12-29T19:58:28+00:00"
        },
        {
          "id": "maoyan",
          "complaints": 48430,
          "observedAt": "2026-12-29T19:58:28+00:00"
        },
        {
          "id": "showstart",
          "complaints": 5109,
          "observedAt": "2026-12-29T19:58:28+00:00"
        },
        {
          "id": "taopiaopiao",
          "complaints": 5268,
          "observedAt": "2026-12-29T19:58:28+00:00"
        },
        {
          "id": "motianlun",
          "complaints": 3386,
          "observedAt": "2026-12-29T19:58:28+00:00"
        },
        {
          "id": "fenwandao",
          "complaints": 3315,
          "observedAt": "2026-12-29T19:58:28+00:00"
        }
      ]
    },
    {
      "date": "2026-12-30",
      "sourceId": "xfb-live",
      "status": "observed",
      "fetchedAt": "2026-12-30T23:42:41+00:00",
      "platforms": [
        {
          "id": "damai",
          "complaints": 110964,
          "observedAt": "2026-12-30T23:42:41+00:00"
        },
        {
          "id": "maoyan",
          "complaints": 48435,
          "observedAt": "2026-12-30T23:42:41+00:00"
        },
        {
          "id": "showstart",
          "complaints": 5110,
          "observedAt": "2026-12-30T23:42:41+00:00"
        },
        {
          "id": "taopiaopiao",
          "complaints": 5268,
          "observedAt": "2026-12-30T23:42:41+00:00"
        },
        {
          "id": "motianlun",
          "complaints": 3389,
          "observedAt": "2026-12-30T23:42:41+00:00"
        },
        {
          "id": "fenwandao",
          "complaints": 3315,
          "observedAt": "2026-12-30T23:42:41+00:00"
        }
      ]
    },
    {
      "date": "2026-12-31",
      "sourceId": "xfb-live",
      "status": "observed",
      "fetchedAt": "2026-12-31T19:51:56+00:00",
      "platforms": [
        {
          "id": "damai",
          "complaints": 110976,
          "observedAt": "2026-12-31T19:51:56+00:00"
        },
        {
          "id": "maoyan",
          "complaints": 48437,
          "observedAt": "2026-12-31T19:51:56+00:00"
        },
        {
          "id": "showstart",
          "complaints": 5112,
          "observedAt": "2026-12-31T19:51:56+00:00"
        },
        {
          "id": "taopiaopiao",
          "complaints": 5272,
          "observedAt": "2026-12-31T19:51:56+00:00"
        },
        {
          "id": "motianlun",
          "complaints": 3391,
          "observedAt": "2026-12-31T19:51:56+00:00"
        },
        {
          "id": "fenwandao",
          "complaints": 3316,
          "observedAt": "2026-12-31T19:51:56+00:00"
        }
      ]
    },
    {
      "date": "2027-01-01",
      "sourceId": "xfb-live",
      "status": "observed",
      "fetchedAt": "2027-01-01T19:52:55+00:00",
      "platforms": [
        {
          "id": "damai",
          "complaints": 110979,
          "observedAt": "2027-01-01T19:52:55+00:00"
        },
        {
          "id": "maoyan",
          "complaints": 48438,
          "observedAt": "2027-01-01T19:52:55+00:00"
        },
        {
          "id": "showstart",
          "complaints": 5112,
          "observedAt": "2027-01-01T19:52:55+00:00"
        },
        {
          "id": "taopiaopiao",
          "complaints": 5272,
          "observedAt": "2027-01-01T19:52:55+00:00"
        },
        {
          "id": "motianlun",
          "complaints": 3393,
          "observedAt": "2027-01-01T19:52:55+00:00"
        },
        {
          "id": "fenwandao",
          "complaints": 3316,
          "observedAt": "2027-01-01T19:52:55+00:00"
        }
      ]
    },
    {
      "date": "2027-01-02",
      "sourceId": "xfb-live",
      "status": "observed",
      "fetchedAt": "2027-01-02T06:18:31+00:00",
      "platforms": [
        {
          "id": "damai",
          "complaints": 110979,
          "observedAt": "2027-01-02T06:18:31+00:00"
        },
        {
          "id": "maoyan",
          "complaints": 48438,
          "observedAt": "2027-01-02T06:18:31+00:00"
        },
        {
          "id": "showstart",
          "complaints": 5112,
          "observedAt": "2027-01-02T06:18:31+00:00"
        },
        {
          "id": "taopiaopiao",
          "complaints": 5272,
          "observedAt": "2027-01-02T06:18:31+00:00"
        },
        {
          "id": "motianlun",
          "complaints": 3393,
          "observedAt": "2027-01-02T06:18:31+00:00"
        },
        {
          "id": "fenwandao",
          "complaints": 3316,
          "observedAt": "2027-01-02T06:18:31+00:00"
        }
      ]
    }
  ],
  "cases": [
    {
      "id": "dec08-schedule",
      "title": "行程冲突，申请退票遇阻",
      "tags": [
        "大麦",
        "退票申请"
      ],
      "summary": "报道记录购票当日提出退款仍被拒的投诉。",
      "complaintAt": "2026-12-08",
      "publishedAt": "2026-12-09",
      "sourceUrl": "https://www.100ec.cn/home/detail--6666647.html",
      "sourceName": "网经社原报道",
      "status": "公开报道",
      "outcome": "截至报道，退款结果未核实",
      "scenario": "personal"
    },
    {
      "id": "dec08-attendee",
      "title": "未出票，变更观演人未获同意",
      "tags": [
        "大麦",
        "实名购票"
      ],
      "summary": "报道记录变更观演人及退款申请受阻的投诉。",
      "complaintAt": "2026-12-08",
      "publishedAt": "2026-12-09",
      "sourceUrl": "https://www.100ec.cn/home/detail--6666647.html",
      "sourceName": "网经社原报道",
      "status": "公开报道",
      "outcome": "截至报道，退款结果未核实",
      "scenario": "personal"
    },
    {
      "id": "dec05-health",
      "title": "提交就医材料后，退款仍有争议",
      "tags": [
        "大麦",
        "健康原因"
      ],
      "summary": "报道记录健康原因退票及平台拒绝说明不足的投诉。",
      "complaintAt": "2026-12-05",
      "publishedAt": "2026-12-09",
      "sourceUrl": "https://www.100ec.cn/home/detail--6666647.html",
      "sourceName": "网经社原报道",
      "status": "公开报道",
      "outcome": "截至报道，退款结果未核实",
      "scenario": "health"
    }
  ],
  "collection": {
    "damai": {
      "status": "success",
      "lastAttemptAt": "2027-01-02T06:18:31+00:00",
      "lastSuccessAt": "2027-01-02T06:18:31+00:00",
      "url": "https://api.xfb315.com/brand/getBrandStatistics?brand_id=18293&type=all",
      "response": {
        "total": 110979,
        "end": 110188,
        "reply_count": 19,
        "solve": 6104,
        "solve_rate": 5.5,
        "end_rate": 99.29
      }
    },
    "maoyan": {
      "status": "success",
      "lastAttemptAt": "2027-01-02T06:18:31+00:00",
      "lastSuccessAt": "2027-01-02T06:18:31+00:00",
      "url": "https://api.xfb315.com/brand/getBrandStatistics?brand_id=18295&type=all",
      "response": {
        "total": 48438,
        "end": 47709,
        "reply_count": 47183,
        "solve": 15317,
        "solve_rate": 31.62,
        "end_rate": 98.49
      }
    },
    "showstart": {
      "status": "success",
      "lastAttemptAt": "2027-01-02T06:18:31+00:00",
      "lastSuccessAt": "2027-01-02T06:18:31+00:00",
      "url": "https://api.xfb315.com/brand/getBrandStatistics?brand_id=24990&type=all",
      "response": {
        "total": 5112,
        "end": 5098,
        "reply_count": 235,
        "solve": 573,
        "solve_rate": 11.21,
        "end_rate": 99.73
      }
    },
    "taopiaopiao": {
      "status": "success",
      "lastAttemptAt": "2027-01-02T06:18:31+00:00",
      "lastSuccessAt": "2027-01-02T06:18:31+00:00",
      "url": "https://api.xfb315.com/brand/getBrandStatistics?brand_id=18299&type=all",
      "response": {
        "total": 5272,
        "end": 5236,
        "reply_count": 6,
        "solve": 556,
        "solve_rate": 10.55,
        "end_rate": 99.32
      }
    },
    "motianlun": {
      "status": "success",
      "lastAttemptAt": "2027-01-02T06:18:31+00:00",
      "lastSuccessAt": "2027-01-02T06:18:31+00:00",
      "url": "https://api.xfb315.com/brand/getBrandStatistics?brand_id=18319&type=all",
      "response": {
        "total": 3393,
        "end": 3390,
        "reply_count": 2443,
        "solve": 2314,
        "solve_rate": 68.2,
        "end_rate": 99.91
      }
    },
    "fenwandao": {
      "status": "success",
      "lastAttemptAt": "2027-01-02T06:18:31+00:00",
      "lastSuccessAt": "2027-01-02T06:18:31+00:00",
      "url": "https://api.xfb315.com/brand/getBrandStatistics?brand_id=54467&type=all",
      "response": {
        "total": 3316,
        "end": 3279,
        "reply_count": 0,
        "solve": 132,
        "solve_rate": 3.98,
        "end_rate": 98.88
      }
    }
  },
  "notices": [
    "已替换旧版 2025 年首页统计，优先展示 2026 年 11 月月报。",
    "平台数据通过公开接口重新采集，并逐一核对官网品牌 ID。",
    "旧版无逐次成功记录的历史曲线已归档；新的趋势从成功采集日起积累。",
    "接口成功仅说明本次取到源站数值，源站统计覆盖范围与最新受理时间仍以源站为准。"
  ]
};
