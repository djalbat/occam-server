"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: Object.getOwnPropertyDescriptor(all, name).get
    });
}
_export(exports, {
    get default () {
        return _default;
    },
    get post () {
        return post;
    }
});
var _stream = require("stream");
var _necessary = require("necessary");
function _define_property(obj, key, value) {
    if (key in obj) {
        Object.defineProperty(obj, key, {
            value: value,
            enumerable: true,
            configurable: true,
            writable: true
        });
    } else {
        obj[key] = value;
    }
    return obj;
}
var POST_METHOD = _necessary.methods.POST_METHOD, createRequest = _necessary.requestUtilities.createRequest, OK_200_STATUS_CODE = _necessary.statusCodes.OK_200_STATUS_CODE, contentFromResponse = _necessary.responseUtilities.contentFromResponse, ACCEPT_HEADER = _necessary.headers.ACCEPT_HEADER, CONTENT_TYPE_HEADER = _necessary.headers.CONTENT_TYPE_HEADER, APPLICATION_JSON_CHARSET_UTF_8_CONTENT_TYPE = _necessary.contentTypes.APPLICATION_JSON_CHARSET_UTF_8_CONTENT_TYPE;
function post(host, uri, query, json, callback) {
    var _obj;
    var jsonString = JSON.stringify(json), method = POST_METHOD, _$headers = (_obj = {}, _define_property(_obj, ACCEPT_HEADER, APPLICATION_JSON_CHARSET_UTF_8_CONTENT_TYPE), _define_property(_obj, CONTENT_TYPE_HEADER, APPLICATION_JSON_CHARSET_UTF_8_CONTENT_TYPE), _obj), content = jsonString; ///
    var request = createRequest(host, uri, query, method, _$headers, function(error, response) {
        if (response === null) {
            error = true;
        } else {
            var statusCode = response.statusCode;
            if (statusCode !== OK_200_STATUS_CODE) {
                error = true;
            }
        }
        if (error) {
            var _$json = null;
            callback(_$json);
            return;
        }
        contentFromResponse(response, function(content) {
            var _$json = null;
            try {
                _$json = JSON.parse(content);
            } catch (error) {} ///
            callback(_$json);
        });
    }), readable = _stream.Readable.from(content);
    readable.pipe(request);
}
var _default = {
    post: post
};

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi4uLy4uL3NyYy91dGlsaXRpZXMvaHR0cC5qcyJdLCJzb3VyY2VzQ29udGVudCI6WyJcInVzZSBzdHJpY3RcIjtcblxuaW1wb3J0IHsgUmVhZGFibGUgfSBmcm9tIFwic3RyZWFtXCI7XG5cbmltcG9ydCB7IG1ldGhvZHMsIGhlYWRlcnMsIGNvbnRlbnRUeXBlcywgc3RhdHVzQ29kZXMsIHJlcXVlc3RVdGlsaXRpZXMsIHJlc3BvbnNlVXRpbGl0aWVzIH0gZnJvbSBcIm5lY2Vzc2FyeVwiO1xuXG5jb25zdCB7IFBPU1RfTUVUSE9EIH0gPSBtZXRob2RzLFxuXHRcdFx0eyBjcmVhdGVSZXF1ZXN0IH0gPSByZXF1ZXN0VXRpbGl0aWVzLFxuICAgICAgeyBPS18yMDBfU1RBVFVTX0NPREUgfSA9IHN0YXR1c0NvZGVzLFxuXHRcdFx0eyBjb250ZW50RnJvbVJlc3BvbnNlIH0gPSByZXNwb25zZVV0aWxpdGllcyxcbiAgICAgIHsgQUNDRVBUX0hFQURFUiwgQ09OVEVOVF9UWVBFX0hFQURFUiB9ID0gaGVhZGVycyxcbiAgICAgIHsgQVBQTElDQVRJT05fSlNPTl9DSEFSU0VUX1VURl84X0NPTlRFTlRfVFlQRSB9ID0gY29udGVudFR5cGVzO1xuXG5leHBvcnQgZnVuY3Rpb24gcG9zdChob3N0LCB1cmksIHF1ZXJ5LCBqc29uLCBjYWxsYmFjaykge1xuXHRjb25zdCBqc29uU3RyaW5nID0gSlNPTi5zdHJpbmdpZnkoanNvbiksXG5cdFx0XHRcdG1ldGhvZCA9IFBPU1RfTUVUSE9ELFxuXHRcdFx0XHRoZWFkZXJzID0ge1xuICAgICAgICAgIFtBQ0NFUFRfSEVBREVSXTogQVBQTElDQVRJT05fSlNPTl9DSEFSU0VUX1VURl84X0NPTlRFTlRfVFlQRSxcbiAgICAgICAgICBbQ09OVEVOVF9UWVBFX0hFQURFUl06IEFQUExJQ0FUSU9OX0pTT05fQ0hBUlNFVF9VVEZfOF9DT05URU5UX1RZUEVcbiAgICAgICAgfSxcblx0XHRcdFx0Y29udGVudCA9IGpzb25TdHJpbmc7XHQvLy9cblxuXHRjb25zdCByZXF1ZXN0ID0gY3JlYXRlUmVxdWVzdChob3N0LCB1cmksIHF1ZXJ5LCBtZXRob2QsIGhlYWRlcnMsIChlcnJvciwgcmVzcG9uc2UpID0+IHtcblx0XHRcdFx0XHRpZiAocmVzcG9uc2UgPT09IG51bGwpIHtcblx0XHRcdFx0XHRcdGVycm9yID0gdHJ1ZTtcblx0XHRcdFx0XHR9IGVsc2Uge1xuXHRcdFx0XHRcdFx0Y29uc3QgeyBzdGF0dXNDb2RlIH0gPSByZXNwb25zZTtcblxuXHRcdFx0XHRcdFx0aWYgKHN0YXR1c0NvZGUgIT09IE9LXzIwMF9TVEFUVVNfQ09ERSkge1xuXHRcdFx0XHRcdFx0XHRlcnJvciA9IHRydWU7XG5cdFx0XHRcdFx0XHR9XG5cdFx0XHRcdFx0fVxuXG5cdFx0XHRcdFx0aWYgKGVycm9yKSB7XG5cdFx0XHRcdFx0XHRjb25zdCBqc29uID0gbnVsbDtcblxuXHRcdFx0XHRcdFx0Y2FsbGJhY2soanNvbik7XG5cblx0XHRcdFx0XHRcdHJldHVybjtcblx0XHRcdFx0XHR9XG5cblx0XHRcdFx0XHRjb250ZW50RnJvbVJlc3BvbnNlKHJlc3BvbnNlLCAoY29udGVudCkgPT4ge1xuXHRcdFx0XHRcdFx0bGV0IGpzb24gPSBudWxsO1xuXG5cdFx0XHRcdFx0XHR0cnkge1xuXHRcdFx0XHRcdFx0XHRqc29uID0gSlNPTi5wYXJzZShjb250ZW50KTtcblx0XHRcdFx0XHRcdH0gY2F0Y2ggKGVycm9yKSB7fVx0Ly8vXG5cblx0XHRcdFx0XHRcdGNhbGxiYWNrKGpzb24pO1xuXHRcdFx0XHRcdH0pO1xuXHRcdFx0XHR9KSxcblx0XHRcdFx0cmVhZGFibGUgPSBSZWFkYWJsZS5mcm9tKGNvbnRlbnQpO1xuXG5cdHJlYWRhYmxlLnBpcGUocmVxdWVzdCk7XG59XG5cbmV4cG9ydCBkZWZhdWx0IHtcblx0cG9zdFxufTtcbiJdLCJuYW1lcyI6WyJwb3N0IiwiUE9TVF9NRVRIT0QiLCJtZXRob2RzIiwiY3JlYXRlUmVxdWVzdCIsInJlcXVlc3RVdGlsaXRpZXMiLCJPS18yMDBfU1RBVFVTX0NPREUiLCJzdGF0dXNDb2RlcyIsImNvbnRlbnRGcm9tUmVzcG9uc2UiLCJyZXNwb25zZVV0aWxpdGllcyIsIkFDQ0VQVF9IRUFERVIiLCJoZWFkZXJzIiwiQ09OVEVOVF9UWVBFX0hFQURFUiIsIkFQUExJQ0FUSU9OX0pTT05fQ0hBUlNFVF9VVEZfOF9DT05URU5UX1RZUEUiLCJjb250ZW50VHlwZXMiLCJob3N0IiwidXJpIiwicXVlcnkiLCJqc29uIiwiY2FsbGJhY2siLCJqc29uU3RyaW5nIiwiSlNPTiIsInN0cmluZ2lmeSIsIm1ldGhvZCIsImNvbnRlbnQiLCJyZXF1ZXN0IiwiZXJyb3IiLCJyZXNwb25zZSIsInN0YXR1c0NvZGUiLCJwYXJzZSIsInJlYWRhYmxlIiwiUmVhZGFibGUiLCJmcm9tIiwicGlwZSJdLCJtYXBwaW5ncyI6IkFBQUE7Ozs7Ozs7Ozs7O1FBd0RBO2VBQUE7O1FBM0NnQkE7ZUFBQUE7OztzQkFYUzt5QkFFd0U7Ozs7Ozs7Ozs7Ozs7O0FBRWpHLElBQU0sQUFBRUMsY0FBZ0JDLGtCQUFPLENBQXZCRCxhQUNMLEFBQUVFLGdCQUFrQkMsMkJBQWdCLENBQWxDRCxlQUNDLEFBQUVFLHFCQUF1QkMsc0JBQVcsQ0FBbENELG9CQUNMLEFBQUVFLHNCQUF3QkMsNEJBQWlCLENBQXpDRCxxQkFDR0UsZ0JBQXVDQyxrQkFBTyxDQUE5Q0QsZUFBZUUsc0JBQXdCRCxrQkFBTyxDQUEvQkMscUJBQ2pCLEFBQUVDLDhDQUFnREMsdUJBQVksQ0FBNUREO0FBRUQsU0FBU1osS0FBS2MsSUFBSSxFQUFFQyxHQUFHLEVBQUVDLEtBQUssRUFBRUMsSUFBSSxFQUFFQyxRQUFRO1FBR3ZDO0lBRmIsSUFBTUMsYUFBYUMsS0FBS0MsU0FBUyxDQUFDSixPQUMvQkssU0FBU3JCLGFBQ1RTLGFBQVUsV0FDSixpQkFESSxNQUNIRCxlQUFnQkcsOENBQ2pCLGlCQUZJLE1BRUhELHFCQUFzQkMsOENBRm5CLE9BSVZXLFVBQVVKLFlBQVksR0FBRztJQUU1QixJQUFNSyxVQUFVckIsY0FBY1csTUFBTUMsS0FBS0MsT0FBT00sUUFBUVosV0FBUyxTQUFDZSxPQUFPQztRQUNyRSxJQUFJQSxhQUFhLE1BQU07WUFDdEJELFFBQVE7UUFDVCxPQUFPO1lBQ04sSUFBTSxBQUFFRSxhQUFlRCxTQUFmQztZQUVSLElBQUlBLGVBQWV0QixvQkFBb0I7Z0JBQ3RDb0IsUUFBUTtZQUNUO1FBQ0Q7UUFFQSxJQUFJQSxPQUFPO1lBQ1YsSUFBTVIsU0FBTztZQUViQyxTQUFTRDtZQUVUO1FBQ0Q7UUFFQVYsb0JBQW9CbUIsVUFBVSxTQUFDSDtZQUM5QixJQUFJTixTQUFPO1lBRVgsSUFBSTtnQkFDSEEsU0FBT0csS0FBS1EsS0FBSyxDQUFDTDtZQUNuQixFQUFFLE9BQU9FLE9BQU8sQ0FBQyxFQUFFLEdBQUc7WUFFdEJQLFNBQVNEO1FBQ1Y7SUFDRCxJQUNBWSxXQUFXQyxnQkFBUSxDQUFDQyxJQUFJLENBQUNSO0lBRTVCTSxTQUFTRyxJQUFJLENBQUNSO0FBQ2Y7SUFFQSxXQUFlO0lBQ2R4QixNQUFBQTtBQUNEIn0=