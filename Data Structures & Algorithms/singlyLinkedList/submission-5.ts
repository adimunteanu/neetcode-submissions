type Node = {
    value: number;
    next: Node;
};

class LinkedList {
    private head: Node | null;

    constructor() {
        this.head = null;
    }

    /**
     * @param {number} index
     * @return {number}
     */
    get(index: number): number {
        let i = 0;
        let curr = this.head;

        while (curr !== null && i < index) {
            curr = curr.next;
            i++;
        }

        if (curr === null) {
            return -1;
        }

        return curr.value;
    }

    /**
     * @param {number} val
     * @return {void}
     */
    insertHead(val: number): void {
        const newHead: Node = { value: val, next: this.head };
        this.head = newHead;
    }

    /**
     * @param {number} val
     * @return {void}
     */
    insertTail(val: number): void {
        let curr = this.head;

        if (curr === null) {
            this.head = { value: val, next: null };
            return;
        }

        while (curr.next !== null) {
            curr = curr.next;
        }

        curr.next = { value: val, next: null };
    }

    /**
     * @param {number} index
     * @return {boolean}
     */
    remove(index: number): boolean {
        let i = 0;
        let curr = this.head;
        let prev = curr;

        if (index === 0 && this.head !== null) {
            this.head = this.head.next;
            return true;
        } else {
            if (index === 0 && this.head === null) {
                return false;
            }
        }

        while (curr !== null && i < index) {
            prev = curr;
            curr = curr.next;
            i++;
        }

        if (curr === null) {
            return false;
        }

        prev.next = curr.next;

        return true;
    }

    /**
     * @return {number[]}
     */
    getValues(): number[] {
        let curr = this.head;
        let arr: number[] = [];

        while (curr !== null) {
            arr.push(curr.value);
            curr = curr.next;
        }

        return arr;
    }
}
